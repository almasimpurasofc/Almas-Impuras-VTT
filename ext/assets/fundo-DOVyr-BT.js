import{O as b,b as at,a as Io,c as _a,C as B,d as gs}from"./obr-sdk-C93lQ-sK.js";import{d as Xn,a as Yn,b as Zn,r as Qn,c as ai,t as oi,l as ti,n as Ir,p as ei,e as ri,f as si,g as Er,F as ni,A as ii}from"./ferida-B4G6ZS6b.js";import{I as Na,E as ys,f as H,a as da,P as Po,M as V,t as li,F as Me,g as la,D as Ma,l as vs,h as Mt,i as no,j as to,k as Rr,m as fi,o as Tr,q as ci,r as Ae,u as qs,w as ui,x as pi,y as Or,z as ke,B as mi,S as di,p as hi,G as xi,H as bi,J as gi,s as St,v as Aa,K as yi,L as vi,N as ws,V as je,O as qi,Q as zs,R as Ms,T as wi,U as sr,W as Vo,X as ot,Y as Pr,d as As,c as zi,Z as Mi,_ as Ai}from"./comum-T358BK7W.js";import{c as Xa,n as ki,h as ks,m as ji,e as So,E as Ka,r as Sr,d as Ne,v as js,a as Ni,p as Ie,D as Ns,b as Is,s as Ii,u as Ei,f as Ri,g as te}from"./habilidades-BSeWmRBE.js";import{b as ta,t as Ee,g as na,d as Es,m as Va,s as Rs,c as Re,a as Jo,e as Ti,r as Oi,f as At,p as _t,A as Ct,h as Pi,i as Si,j as Ci,k as Li}from"./areas-QNGbTfbD.js";import{N as Q,v as nr,e as $i,E as Hi,d as Cr,f as Vi,h as ee,c as Lr}from"./opcoes-magia-BoHMZphn.js";import{h as ir,A as Di,c as re,p as Fi,a as Gi}from"./condicoes-5eZf6e3g.js";import{c as Wi,M as go}from"./mira-7BdC5-jz.js";import{j as Bi,u as Ui,k as Ki,m as Ji,a as Eo,o as Lt,l as _i,q as Xi,f as Yi,p as Ts,g as Zi,h as Qi,v as al,w as Te,x as ol,y as tl}from"./app-ficha-DqwuUtdO.js";import{i as $r,t as Oe,o as el,r as rl}from"./iniciativa-Bt5G9vIK.js";import{c as sl}from"./aura-desenho-BR5LjzC7.js";import{f as nl}from"./ferramenta-areas-CwuzxU7N.js";import"./vfx-bordas-CDVRz8dx.js";import"./auras-C3x7JSEh.js";const ka=`
float sat(float x){return clamp(x,0.,1.);}
float fase(float t,float a,float b){return sat((t-a)/(b-a));}
float sai(float v){return 1.-(1.-v)*(1.-v)*(1.-v);}
float sino(float x){return sin(3.14159265*sat(x));}
float brilho(float d,float w){float q=d/max(.001,w);return 1./(1.+q*q);}
float fio(float d,float w){return 1.-smoothstep(w*.25,w,abs(d));}
float rastro(float x,float ponta,float comprimento){
  return smoothstep(ponta-comprimento,ponta,x)*(1.-smoothstep(ponta,ponta+.015,x));
}
float corte(float2 p,float h,float curva,float w){
  float y=p.y/max(.001,h);
  return brilho(p.x+curva*y*y,w*(1.-sat(y*y))+.002)*(1.-smoothstep(.65,1.,abs(y)));
}
float onda(float2 p,float r,float w){return brilho(length(p)-r,w);}
float raio(float2 p,float s){
  float tronco=.055*sin(23.*p.x+s)+.028*sin(52.*p.x+3.*s);
  float ramo=tronco+.52*max(0.,p.x-.38);
  return (brilho(p.y-tronco,.012)+.55*brilho(p.y-ramo,.008)*sino(fase(p.x,.38,.81)))*sino(p.x);
}
float estilhaco(float2 p,float w){return 1.-smoothstep(.7,1.,(abs(p.x)+4.*abs(p.y))/w);}
float particulas(float2 p,float u,float limite){
  if(u<=0.||u>=1.||dot(p,p)>1.4)return 0.;
  float v=0.;
  for(int i=0;i<10;i++){
    float j=float(i);
    if(j<limite){
      float a=j*2.4+.67;
      float2 dir=float2(cos(a),sin(a));
      float2 q=float2(dot(p,dir),dot(p,float2(-dir.y,dir.x)));
      q.x-=sai(u)*(.38+.057*j);
      v+=estilhaco(q,.09*(1.-u)+.015);
    }
  }
  return v*sino(u);
}
half4 luz(float halo,float nucleo){
  float3 c=float3(.09,.65,.84)*max(0.,halo)+float3(.88,1.,1.)*max(0.,nucleo);
  c=clamp(c,0.,1.);
  return half4(half3(c),half(max(c.r,max(c.g,c.b))));
}
`,io=new Set,mt=new Map;let kt=0;const lr=1e3/60;function Os(a){let t=1/0;for(const e of a)t=Math.min(t,e.proximo);return t}function il(a){for(const t of a)if(t.reserva)return!0;return!1}function ll(a){if(!(a.pulso||typeof Worker>"u"))try{let e=function(){if(a.pulso!==t)return;const o=Os(a.itens);t.postMessage(Math.max(lr,o-performance.now()+2))};const t=new Worker(new URL(""+new URL("pulso-vfx-D5nP74Zq.js",import.meta.url).href,import.meta.url));a.pulso=t,t.onmessage=()=>{if(a.pulso===t){if(!a.ocupada){for(const o of a.itens)if(o.proximo<=performance.now()){Se(a);break}}e()}},t.onerror=()=>{a.pulso===t&&(a.pulso=null),t.terminate()},e()}catch{a.pulso?.terminate(),a.pulso=null}}function Ps(a){if(a.ocupada||a.timer!=null||!a.itens.size)return;const t=Os(a.itens)-performance.now();if(t<=0)return void Se(a);const e=typeof requestAnimationFrame=="function"&&t<=lr+1,o=()=>{!a.ocupada&&a.itens.size&&Se(a)};e&&(a.raf=requestAnimationFrame(o)),a.timer=setTimeout(o,e?Math.max(t+2,4):Math.max(t,1))}function Pe(a){a.raf!=null&&cancelAnimationFrame(a.raf),clearTimeout(a.timer),a.timer=a.raf=null}function fl(a,t){const e=t-a.inicio;if(!a.reserva)return e/a.ms;const o=t-a.ultimo;a.ultimo=t;const s=Math.max(50,a.passo*2);return o>s?a.atraso=Math.min(180,a.atraso+o-s):a.atraso=Math.max(0,a.atraso-o*.2),(e-a.atraso)/a.ms}async function Se(a){Pe(a),a.ocupada=!0;const t=performance.now(),e=a.lote;for(const o of a.itens){const s=fl(o,t);if(s>=1){o.encerrar(void 0,!0);continue}if(t+1<o.proximo)continue;o.proximo+=o.passo,o.proximo<=t&&(o.proximo=t+o.passo);const n=o.fase?o.fase(s):s;n!==o.u&&(o.u=n,e.set(o.item.id,o))}try{if(e.size){const o=Array.from(e.values(),s=>s.item);await a.local.updateItems(o,s=>{for(const n of s){const r=e.get(n.id);if(!r||!io.has(r))continue;const i=r.leve||io.size>6?3:10;n.uniforms=r.item.uniforms.map(f=>f.name==="prog"?{name:f.name,value:r.u}:f.name==="budget"?{name:f.name,value:i}:r.mover?{...f}:f),r.mover?.(n,r.u)}},!0)}}catch(o){for(const s of e.values())s.encerrar(o)}finally{e.clear(),a.ocupada=!1,Ps(a)}}function cl(){kt++;for(const a of io)a.encerrar()}function Ce(a,t,e,o,s,n,r=!1){return $t(a,[{item:t,mover:s,reserva:r}],e,o,n)}async function $t(a,t,e,o,s,n){if(!t.length||s?.aborted)return;if(t.length>12)throw Error("Limite de 12 desenhos simultâneos.");for(;io.size+t.length>12;)io.values().next().value.encerrar();const r=kt;let i,f=!1;const l=new Promise(d=>{i=d}),u=t.map(({item:d,mover:h,fase:m,reserva:x})=>({item:d,mover:h,fase:m,reserva:x,ms:e,leve:o,passo:o?1e3/30:lr,encerrar:c}));function c(d,h=!1){if(f)return;f=!0;const m=mt.get(a);for(const x of u)io.delete(x),m?.itens.delete(x);m?.pulso&&!il(m.itens)&&(m.pulso.terminate(),m.pulso=null),m&&!m.itens.size&&(Pe(m),mt.delete(a)),i({erro:d,completo:h})}for(const d of u)io.add(d);const p=()=>c();s?.addEventListener("abort",p,{once:!0});try{if(await a.addItems(u.map(y=>y.item)),f)return;let d=mt.get(a);d||(d={local:a,itens:new Set,lote:new Map},mt.set(a,d));const h=performance.now();for(const y of u)y.inicio=y.ultimo=h,y.atraso=0,y.proximo=h+y.passo,d.itens.add(y);u.some(y=>y.reserva)&&ll(d),d.raf==null&&d.timer!=null&&!o&&Pe(d),Ps(d);const{erro:m,completo:x}=await l;if(m)throw m;x&&n&&!s?.aborted&&await n()}finally{s?.removeEventListener("abort",p),c();const d=u.map(h=>h.item.id);try{await a.deleteItems(d)}catch{if(r===kt&&a.getItems)try{const h=await a.getItems(d);if(r===kt){const m=h.filter(x=>x.type==="EFFECT"&&u.some(({item:y})=>y.id===x.id&&y.type===x.type&&y.name===x.name&&y.sksl===x.sksl));m.length&&await a.deleteItems(m.map(x=>x.id))}}catch(h){console.warn(h)}}}}const se=Na+"/ponto",ne=Na+"/marcar",Hr=3600,ul=350,Vr=a=>{const t=parseInt(a.slice(1),16);return{x:(t>>16&255)/255,y:(t>>8&255)/255,z:(t&255)/255}},pl=`
uniform float2 size;
uniform float3 ca;
uniform float3 cb;
uniform float prog;
float sat(float x){return clamp(x,0.,1.);}
float luz(float d,float w){float q=d/w;return 1./(1.+q*q*q*q);}
half4 main(float2 coord){
  float2 p=(coord/size-.5)*2.;
  float r=length(p);
  if(r>=1.)return half4(0.);
  float s=prog*3.6;
  float vida=smoothstep(0.,.05,prog)*(1.-smoothstep(.84,1.,prog));
  float cai=1.-exp(-7.*s);
  float g=s*1.1;
  float2 q=float2(p.x*cos(g)-p.y*sin(g),p.x*sin(g)+p.y*cos(g));
  float pulso=.5+.5*cos(s*5.2);
  float lado=.085+.02*pulso;
  float los=abs(q.x)+abs(q.y)-lado;
  float cheio=1.-smoothstep(-.012,.012,los);
  float contorno=luz(los,.016);
  float raio=.62-.32*cai+.022*pulso;
  float2 a=abs(p);
  float m=max(a.x,a.y);
  float n=min(a.x,a.y);
  float seta=(1.-smoothstep(-.012,.012,n-.62*(m-raio)))*step(raio,m)*(1.-smoothstep(raio+.115,raio+.135,m));
  float aro=luz(r-raio+.075,.014)*.75;
  float ondas=0.;
  for(int i=0;i<2;i++){
    float u=fract(s/1.5-float(i)*.5);
    float viva=step(float(i)*.75,s);
    ondas+=viva*luz(r-.2-.72*u,.012+.03*(1.-u))*(1.-u)*(1.-u);
  }
  float brilho=.55*exp(-r*r*26.)*(.7+.3*pulso);
  float claro=sat(cheio+contorno*.7+seta*.9+aro+ondas+brilho);
  float sombra=.64*exp(-r*r*6.)*(1.-r);
  float3 cor=mix(ca,cb,sat(cheio*.85+contorno*.5+seta*.45+ondas*.25));
  float al=sat(claro+sombra*(1.-claro))*vida;
  return half4(cor*claro*vida,al);
}`,Dr=a=>Number.isFinite(a)&&Math.abs(a)<1e8;function ml(a){return!a||!Dr(a.x)||!Dr(a.y)?null:{x:a.x,y:a.y,el:ys.some(t=>t[0]===a.el)?a.el:"",n:typeof a.n=="string"?a.n.replace(/\s+/g," ").trim().slice(0,24):""}}function dl(a,t,e,o){const s=a.filter(r=>{const i=H(r);return i?.mana?.[0]&&da(r,i,e,o)}),n=s.find(r=>t.includes(r.id))||(e==="GM"?null:s.find(r=>H(r).jog?.includes(o))||s[0]);return n?H(n).mana[0]:""}async function hl(a){const t=new Map;let e=0,o=0;async function s(i,f){t.get(f)?.();const[l,u]=Xa(i.el),c=a.dpi(),p=a.cfg(),d=`${se}/${++o}`,h=await b.viewport?.getScale?.().catch(()=>1)||1,m=Math.max(c*2.4,120/h),x=Math.max(c*.24,13/h),y=R=>R.layer("TEXT").locked(!0).disableHit(!0).disableAutoZIndex(!0).name("Ponto marcado · Almas Impuras"),q=x*16,v=[],w=new AbortController,M=p.efxv===!1||p.qual==="desempenho";if(i.n&&v.push(y(at()).id(d+":n").zIndex(203).plainText(i.n).textType("PLAIN").width(q).height(x*1.5).fontSize(x).fontWeight(800).textAlign("CENTER").textAlignVertical("MIDDLE").padding(0).fillColor("#fff6e6").strokeColor("#000000").strokeOpacity(.9).strokeWidth(x*.13).position({x:i.x-q/2,y:i.y+m*.27}).build()),M){const R=m*.15,U=R*.55,K=[];for(let X=0;X<=28;X++)K.push([X?B.LINE:B.MOVE,R*Math.cos(X*Math.PI/14),R*Math.sin(X*Math.PI/14)]);K.push([B.CLOSE],[B.MOVE,0,-U],[B.LINE,U,0],[B.LINE,0,U],[B.LINE,-U,0],[B.CLOSE]),v.push(y(Io()).id(d+":a").zIndex(202).commands(K).fillRule("evenodd").fillColor(l).fillOpacity(.45).strokeColor(u).strokeOpacity(1).strokeWidth(m*.014).position({x:i.x,y:i.y}).build())}let z=!1,k;const O=()=>{z||(z=!0,k?.(),w.abort(),t.get(f)===O&&t.delete(f),v.length&&b.scene.local.deleteItems(v.map(R=>R.id)).catch(()=>{}))};if(t.set(f,O),v.length&&await b.scene.local.addItems(v).catch(()=>{}),z){v.length&&b.scene.local.deleteItems(v.map(R=>R.id)).catch(()=>{});return}if(k=Xn(Hr,O),M)return;const I=y(_a()).id(d+":e").zIndex(202).effectType("STANDALONE").blendMode("SRC_OVER").width(m).height(m).position({x:i.x-m/2,y:i.y-m/2}).sksl(pl).uniforms([{name:"ca",value:Vr(l)},{name:"cb",value:Vr(u)},{name:"prog",value:0}]).build();Ce(b.scene.local,I,Hr,!1,void 0,w.signal).catch(console.warn)}b.broadcast.onMessage(se,({data:i,connectionId:f})=>{const l=ml(i);l&&s(l,f||"").catch(console.warn)}),b.scene.onReadyChange(()=>{for(const i of[...t.values()])i()});const n=new URL("acao/ponto.svg",location.href).href,r=ne+"/toque";await b.tool.create({id:ne,icons:[{icon:n,label:"Marcar ponto (Almas Impuras)"}],defaultMode:r}),await b.tool.createMode({id:r,icons:[{icon:n,label:"Toque no mapa: todos veem o sinal",filter:{activeTools:[ne]}}],cursors:[{cursor:"crosshair"}],async onToolClick(i,f){const l=Date.now(),u=f?.pointerPosition;if(!u||l-e<ul)return!1;e=l;const[c,p]=await Promise.all([b.player.getSelection(),b.player.getName()]),d=dl(a.itens(),c||[],a.papel(),b.player.id);return b.broadcast.sendMessage(se,{x:u.x,y:u.y,el:d,n:p},{destination:"ALL"}).catch(console.warn),!1}})}const fr=ka+`
float2 gira(float2 p,float a){
  float x=cos(a),y=sin(a);
  return float2(p.x*x-p.y*y,p.x*y+p.y*x);
}
float linha(float2 p,float2 a,float2 b,float w){
  float2 d=b-a;
  return brilho(length(p-a-d*sat(dot(p-a,d)/max(.00001,dot(d,d)))),w);
}
float los(float2 p,float2 tam){
  return 1.-smoothstep(.86,1.,dot(abs(p),1./tam));
}
float folha(float2 p,float l){
  float2 q=p/l;
  float f=1.-smoothstep(.84,1.,q.x*q.x+abs(q.y)*2.15);
  return f*(.45+.36*step(.0,q.y)+.6*fio(q.y,.06));
}
float mira(float2 p,float raioM,float lados){
  float r=length(p),a=atan(p.y,p.x+.0001);
  return brilho(r-raioM,.021)*smoothstep(.05,.43,abs(sin(a*lados*.5)))
    +fio(sin(a*lados*.5),.07)*sino(fase(r,raioM-.22,raioM+.13));
}
float olho(float2 p,float abrir){
  return brilho(abs(p.y)-abrir*(.3-.65*p.x*p.x),.022)*fio(p.x,.86)
    +brilho(length(p)-.16,.026)*abrir;
}
float escudo(float2 p){
  p.x=abs(p.x);
  return linha(p,float2(0.,-.57),float2(.48,-.38),.026)
    +linha(p,float2(.48,-.38),float2(.38,.28),.026)
    +linha(p,float2(.38,.28),float2(0.,.6),.026);
}
float lamina(float2 p){
  return fio(p.x,.045)*smoothstep(-.85,-.55,p.y)*(1.-smoothstep(.21,.25,p.y))
    +linha(p,float2(-.21,.22),float2(.21,.22),.03)
    +linha(p,float2(0.,.22),float2(0.,.51),.027);
}
float cruz(float2 p,float d){
  return fio(min(abs(p.x),abs(p.y)),d*.29)*fio(max(abs(p.x),abs(p.y)),d);
}
float2 setor(float ang,float r,float n){
  float a=mod(ang+3.141593/n,6.283186/n)-3.141593/n;
  return float2(cos(a),sin(a))*r;
}
float garra(float2 p,float l){
  float d=p.x+.34*p.y*p.y;
  return corte(p,l,.34*l*l,.034)+corte(p+float2(.15,.09),l*.83,.24*l*l,.025)
    +fio(d-.15,.03)*sino(fase(p.y,-l*.65,l*.72));
}
`,Ba="1.,.72,.37",mo="1.,.68,.13",Fr="1.,.87,.4",ho=".24,.95,.58",Gr=".36,.85,1.",Wr="1.,.12,.06",ie=".67,.34,1.",Co=".46,1.,.88",ko={"Ataque Furtivo":[780,".91,.09,.29",`
    float2 q=gira(p,.89);
    q.x+=.63-1.26*sai(fase(u,.18,.54));
    v=corte(q,.94,.18,.075)+.33*corte(q-float2(.14,.12),.71,.16,.045);
    c=corte(q,.92,.18,.019)+.7*particulas(p,fase(u,.41,.88),budget);`],Aparar:[820,Gr,`
    float2 q=gira(p,.79);
    v=lamina(q+float2(.0,.12))+.7*corte(gira(p,-.71)+float2(.52*sino(u)-.54,0.),.83,.14,.044);
    c=particulas(p,fase(u,.3,.85),budget)+.5*brilho(r,.13)*h;`],"Estudar Alvo":[1240,".97,.28,.5",`
    v=olho(p,.65+.35*h)+.63*mira(p,.72,6.);
    c=los(p-float2(.14*sin(t*3.),0.),float2(.058,.18))+.6*fio(p.y-.5*sin(t*4.),.018)*fio(p.x,.58);`,"selo"],"Fúria Incontrolável":[1110,Wr,`
    float2 q=float2(abs(p.x),p.y);
    float d=q.x-.66+.23*q.y*q.y+.036*sin(13.*q.y+9.*t);
    float fogo=sino(fase(q.y,-.86,.65));
    v=brilho(d,.075)*fogo+garra(gira(q-float2(.55,0.),-.42),.65)*.64;
    c=brilho(d,.016)*fogo*(.5+h)+.45*onda(q,.58+.09*h,.018);`],"Mente Paciente":[1610,".62,.85,1.",`
    float2 q=float2(p.x,p.y*1.65-.46);
    float2 b=float2(abs(p.x),p.y);
    v=onda(q,.34+.43*k,.019)+.56*onda(q,.21+.3*k,.017);
    c=folha(gira(p+float2(0.,.17),1.57),.36)+folha(gira(b-float2(.22,-.04),.76),.35)
      +folha(gira(b-float2(.33,.13),.18),.28);`],Resiliência:[950,Ba,`
    float2 q=setor(a,r,6.);
    v=brilho(max(abs(q.x-.59+.07*h)-.09,abs(q.y)-.28),.035);
    c=escudo(p)*(.6+h)+cruz(p,.23)+.6*onda(p,.89-.59*k,.025);`],"Ataque com Escudo":[850,Ba,`
    float2 q=p*(1.85-.89*k);
    v=escudo(q)+.5*escudo(q*1.24)+onda(p,.28+.63*k,.045);
    c=los(q,float2(.16,.28))+particulas(p,fase(u,.39,1.),budget);`],"Postura Defensiva":[1170,".31,.74,1.",`
    float2 q=float2(abs(p.x),p.y);
    float2 b=q-float2(.67+.025*h,0.);
    v=escudo(float2(b.x*3.,b.y*1.21))+.46*brilho(r-.68,.035);
    c=linha(b,float2(0.,-.44),float2(0.,.43),.019)+los(b,float2(.086,.19));`],Estrategista:[1280,Gr,`
    float2 q=setor(a-.785,r,4.);
    v=los(q-float2(.46+.12*k,0.),float2(.32,.105))+.5*mira(p,.43,4.);
    c=linha(q,float2(.18,0.),float2(.6,0.),.014)+onda(p,.35,.018);`],"Guarda Fechada":[1070,".28,.62,1.",`
    float2 q=float2(abs(p.x),abs(p.y));
    float d=max(q.x*.94+q.y*.41,q.y)-.71;
    v=brilho(d,.039)+.55*brilho(d-.077,.017);
    c=los(setor(a,r,8.)-float2(.735,0.),float2(.12,.061))*(.63+.35*sin(4.*a+3.*t));`],"Grito de Guerra":[1210,mo,`
    float2 b=float2(abs(p.x),p.y);
    v=linha(b,float2(0.,-.53),float2(.55,-.18),.057)
      +linha(b,float2(0.,-.23),float2(.41,.04),.036)+onda(p,.55+.18*h,.017);
    c=los(p-float2(0.,.24),float2(.108,.32));`,"selo"],"Resposta Tática":[870,".24,.72,1.",`
    float2 q=gira(p,-.52);
    q.x=abs(q.x);
    v=linha(q,float2(0.,-.5),float2(.44,-.03),.066)+linha(q,float2(0.,-.13),float2(.36,.24),.042);
    c=brilho(r-.63,.028)*sino(fract(a/6.283-t*1.4));`],"Impulso Decisivo":[920,mo,`
    float2 q=float2(abs(p.x),p.y+.22*k);
    v=linha(q,float2(0.,-.5),float2(.49,.08),.05)+linha(q,float2(0.,-.14),float2(.49,.44),.035);
    c=brilho(q.x-.13,.022)*fio(q.y-.46,.56)+particulas(p,fase(u,.25,.98),budget);`],"Presa Jurada":[1280,"1.,.4,.047",`
    float2 q=float2(abs(p.x),p.y);
    v=mira(p,.73+.025*h,4.)+linha(q,float2(.37,-.45),float2(.12,-.72),.038)
      +linha(q,float2(.12,-.72),float2(.21,-.9),.025);
    c=los(p+float2(0.,.715),float2(.093,.16))+los(p-float2(0.,.72),float2(.056,.09));`],"Guardião do Refúgio":[1460,ho,`
    float2 q=float2(abs(p.x),p.y);
    v=linha(q,float2(0.,-.61),float2(.66,.08),.037)+linha(q,float2(.49,-.09),float2(.49,.42),.029);
    c=folha(gira(q-float2(.24,.32),.33),.27)+los(p,float2(.13,.23));`],"Munições Rúnicas":[1140,Co,`
    float2 q=setor(a+.5*t,r,3.);
    v=los(q-float2(.49,0.),float2(.31,.115))+mira(p,.74,9.);
    c=linha(q,float2(.05,0.),float2(.74,0.),.019)+onda(p,.32,.016);`],"Foco de Caça":[1150,ho,`
    v=mira(p,.8-.3*k,4.)+.5*onda(p,.51,.018);
    c=los(p,float2(.08,.19))+cruz(p,.16);`],Tensionar:[880,mo,`
    float2 q=gira(p,-.26);
    v=corte(q-float2(.53,0.),.77,.53,.042)+linha(float2(q.x,abs(q.y)),float2(-.55*h,0.),float2(0.,.74),.014);
    c=linha(q,float2(-.58,0.),float2(.72,0.),.021)+los(q-float2(.66,0.),float2(.2,.085));`],"Disparo Preciso":[890,Fr,`
    v=mira(p,.89-.55*k,4.)+.58*onda(p,.74-.5*k,.022);
    c=cruz(p,.19)+brilho(r,.05);`],"Disparo Desarmante":[970,Ba,`
    float2 q=gira(p,1.2*k);
    v=lamina(q)+.65*corte(gira(p,1.1),.66,.08,.047);
    c=particulas(p,fase(u,.36,.96),budget)+.4*escudo(p);`],"Disparo Rasteiro":[1010,"1.,.56,.17",`
    float2 q=float2(p.x,(p.y-.33)*3.);
    v=onda(q,.24+.55*k,.06)+.75*onda(q,.52,.029);
    c=corte(gira(q,1.57),.73,.17,.052);`],"Disparo Arrastado":[1240,Ba,`
    float2 q=gira(p,t*3.);
    v=onda(float2(q.x,q.y*1.5),.79-.28*k,.042);
    c=brilho(r-.61+.033*sin(30.*a-8.*t),.022)+los(q-float2(.52,0.),float2(.15,.075));`],Reconhecimento:[1330,ho,`
    v=olho(p,k)+.37*onda(p,.79,.015);
    c=cruz(p,.15)+fio(p.x-.51*sin(t*4.7),.017)*fio(p.y,.45);`],Vigília:[1550,Co,`
    float2 q=gira(p,-2.4*t);
    v=onda(p,.31,.025)+.65*onda(p,.59,.021)+.4*onda(p,.78,.014);
    c=linha(q,float2(0.),float2(.77,0.),.025)+.33*sino(fract(a/6.283-t*.38))*fio(r,.84);`],Preparo:[1200,Ba,`
    float2 q=abs(p);
    v=brilho(max(q.x-.43,q.y-.34),.035)+linha(q,float2(.15,.35),float2(.15,.55),.027);
    c=los(p+float2(0.,.03),float2(.14,.19))+fio(p.y+.03,.019)*fio(p.x,.47);`],Rastrear:[1490,"1.,.65,.29",`
    for(int i=0;i<3;i++){
      float j=float(i);
      float2 q=p-float2(.14*cos(j*3.14159),.47-.47*j);
      float2 g=setor(atan(q.y,q.x+.0001),length(q),4.);
      v+=sino(fase(u,.14*j,.68+.14*j))*(brilho(length(q),.105)+los(g-float2(.154,0.),float2(.065,.056)));
    }`],Recuar:[925,Co,`
    float2 q=float2(p.x-.33+.66*k,abs(p.y));
    v=linha(q,float2(-.4,0.),float2(0.,.43),.064)+linha(q,float2(0.),float2(.4,.43),.04);
    c=linha(q,float2(.12,.16),float2(.81,.16),.016);`],Armadilheiro:[1370,Ba,`
    float2 q=setor(a-.65*k,r,8.);
    v=onda(p,.59,.033)+linha(q,float2(.44,0.),float2(.7,0.),.05);
    c=los(abs(p)-float2(.145),float2(.14))+onda(p,.28,.018);`],"Armadilha de Caça":[1020,Ba,`
    float2 q=float2(p.x,abs(p.y)-.39*(1.-k));
    v=onda(q,.47,.045);
    c=los(float2(fract(q.x*5.)-.5,q.y-.16-.5*q.x*q.x),float2(.44,.175))*fio(q.x,.56);`],"Isca Elemental":[1480,mo,`
    float2 q=setor(a-t*.7,r,3.);
    v=linha(q,float2(.41,0.),float2(.13,.46),.022)+onda(p,.55,.022);
    c=los(p,float2(.12,.24))+.8*particulas(p,fase(u,.5,.96),budget);`],"Armadilha de Graxa Alquímica":[1300,".63,.78,.14",`
    float2 q=float2(p.x,p.y*1.25);
    float d=length(q)-(.16+.5*k)*(.89+.11*cos(5.*a)+.08*sin(9.*a+t*4.));
    v=brilho(d,.046)+.34*(1.-smoothstep(-.04,.0,d));
    c=brilho(d+.11,.012)*sino(fract(3.*a/6.283+.2*t));`],"Armadilha de Explosão de Vento":[910,Co,`
    float2 q=setor(a-.36*k,r,6.);
    v=brilho(q.y-.11*sin(q.x*7.),.023)*sino(fase(q.x,.39*k,.25+.7*k));
    c=onda(p,.14+.74*k,.026)+los(q-float2(.82*k,0.),float2(.15,.045));`],"Segredo Espinhoso":[1170,".46,.84,.12",`
    float2 q=setor(a-.3*k,r,8.);
    v=brilho(r-.48-.041*sin(8.*a),.04);
    c=los(gira(q-float2(.58,.06),-.7),float2(.19,.056))*k;`],"Segredo Perfumado":[1700,"1.,.33,.68",`
    float2 q=setor(a-.75*t,r,5.);
    v=folha(q-float2(.31,0.),.27)+.43*brilho(r-.66-.078*cos(5.*a-4.*t),.024);
    c=brilho(r,.105)+los(q-float2(.73,.0),float2(.053,.04));`],"Segredo Frutífero":[1660,"1.,.47,.07",`
    float2 q=setor(a-.52,r,3.)-float2(.36,0.);
    v=brilho(length(q)-.16,.035)+.43*fio(length(q),.23);
    c=folha(gira(q-float2(.19,.05),-.56),.124)+brilho(length(q+float2(.07)),.032);`],"Segredo Viscoso":[1360,ho,`
    float2 q=setor(a+.35*sin(t*2.),r,7.);
    v=folha(gira(q-float2(.61,0.),-.89),.24);
    c=brilho(r-.54,.02)+.38*brilho(r-.71,.014);`],"Segredo Frondoso":[1290,ho,`
    float2 q=float2(abs(p.x),p.y);
    v=linha(q,float2(0.,-.34),float2(.12,.31),.055)+linha(q,float2(.12,.31),float2(.64,.55),.029)
      +linha(q,float2(.19,.34),float2(.33,.68),.025);
    c=folha(gira(q-float2(.3,-.23),.61),.39);`],"Surto Elemental":[1330,ie,`
    float2 q=setor(a+.9*t,r,8.);
    float s=fract(.12+u*.88);
    v=los(q-float2(.86-.65*s,0.),float2(.18,.045))+brilho(r-.69+.06*h,.018);
    c=onda(q,.86-.71*s,.032)+.36*brilho(r,.22)*h;`],"Dobrador de Essência":[1420,ie,`
    float2 q=setor(a-t,r,4.);
    v=linha(q,float2(.6,0.),float2(.33,.33),.027)+onda(p,.68,.024);
    c=los(q-float2(.29,0.),float2(.21,.067));`],"Dobra Acelerada":[860,".37,.9,1.",`
    float2 q=gira(p,5.6*k);
    v=linha(q,float2(0.),float2(.0,-.56),.034)+linha(q,float2(0.),float2(.38,.0),.026);
    c=mira(p,.62,12.)+brilho(r-.75,.025)*sino(fract(a/6.283+t*1.8));`],"Dobra Estendida":[1390,ie,`
    float2 q=abs(gira(p,.33));
    v=onda(float2(p.x,p.y*1.52),.29+.48*k,.031)+linha(q,float2(.17,0.),float2(.69*k,0.),.025);
    c=los(q-float2(.7*k,0.),float2(.2,.085));`],"Dobra Certeira":[1020,".89,.36,1.",`
    float2 q=setor(a-.78*k,r,4.);
    v=linha(q,float2(.14,0.),float2(.4,.16),.026)+linha(q,float2(.4,.16),float2(.8,0.),.021);
    c=onda(p,.76-.58*k,.023)+cruz(p,.16);`],"Dobra Eficiente":[1210,".38,.6,1.",`
    float2 q=setor(a+.62*t,r,6.);
    v=los(gira(q-float2(.68-.32*k,0.),.41),float2(.25,.07));
    c=onda(p,.22+.025*h,.023)+brilho(r,.12);`],"Dobra Mirada":[1410,".47,.91,1.",`
    float2 q=setor(a+.35*t,r,6.);
    v=brilho(q.x-.59,.028)+escudo(p*1.5);
    c=los(q-float2(.61,0.),float2(.124,.054));`],"Arma Abençoada":[1500,Fr,`
    float2 q=gira(p,-.68);
    v=lamina(q)+.7*onda(q,.46,.016);
    c=cruz(q+float2(0.,.35+.21*sin(3.*t)),.21)+.5*brilho(q.x,.09)*fio(q.y,.72);`,"arma"],"Indulgência e Julgamento":[1660,mo,`
    float2 q=float2(abs(p.x),p.y);
    v=linha(q,float2(0.,-.65),float2(0.,.5),.02)+linha(q,float2(0.,-.28),float2(.54,-.22),.034)
      +linha(q,float2(.41,-.24),float2(.53,.18),.018)+linha(q,float2(.41,-.24),float2(.27,.18),.018);
    c=fio(length(q-float2(.4,.1))-.18,.036)*smoothstep(.13,.18,q.y)+los(p+float2(0.,.53),float2(.1,.21));`],"Cura Acelerada":[1620,".08,.9,.87",`
    float2 q=setor(a+.46*t,r,3.);
    v=brilho(r-.65-.07*sin(3.*a+t*1.38),.035)+.46*onda(p,.71,.018);
    c=cruz(q-float2(.65,0.),.122)*(.72+.27*h);`],"Arma Flamejante":[1260,Wr,`
    float2 q=gira(p,-.64);
    v=lamina(q)+brilho(abs(q.x)-.103-.045*sin(18.*q.y+10.*t),.065)*sino(fase(q.y,-.92,.22));
    c=fio(q.x,.02)*fio(q.y+.27,.67)+.7*brilho(length(q-float2(.11,-.46-.17*h)),.04);`,"arma"],"Escudo Rochoso":[1430,".84,.51,.23",`
    float2 q=abs(p);
    v=escudo(p)+.55*escudo(p*1.23);
    c=linha(q,float2(0.),float2(.34,.19),.025)+linha(q,float2(0.),float2(0.,.41),.026)+los(p,float2(.14,.24));`,"selo"],Inferioridade:[1540,".57,.14,.87",`
    float2 q=float2(p.x,p.y+.42);
    v=brilho(q.y-.49*q.x*q.x+.18,.084)*fio(q.x,.83);
    c=olho(q*1.4,.4+.44*h)+.48*brilho(length(q),.17);`],"Precisão Elétrica":[1040,".45,.34,1.",`
    float2 q=gira(p,-.67);
    v=lamina(q)+raio(float2(-q.y+.22,q.x),3.*t);
    c=cruz(q-float2(.0,.24),.17)+.6*raio(float2(-q.y+.3,-q.x),5.*t);`,"arma"],"Passos do Vento":[1250,Co,`
    float2 q=float2(p.x,p.y*2.6-.94);
    v=onda(q,.69+.046*h,.035)*(.54+.45*sin(a*2.+t*4.));
    c=brilho(length(q+float2(.0,.23))-.61,.018)*sino(fract(a/6.283-t*.45));`],Kiai:[900,"1.,.29,.16",`
    float2 q=setor(a,r,8.);
    v=onda(p,.21+.62*k,.044)+.51*onda(p,.1+.49*k,.02);
    c=los(q-float2(.48+.2*k,0.),float2(.26,.055))*h;`],"Sentō no Kata":[1240,Ba,`
    v=lamina(gira(p,.65))+lamina(gira(p,-.65));
    c=onda(p,.71,.024);`,"selo"],"Kata Tartaruga":[1450,ho,`
    float2 q=setor(a,r,6.);
    v=brilho(q.x-.64,.031)+.61*brilho(q.x-.52,.014);
    c=linha(q,float2(.52,0.),float2(.65,0.),.022);`],"Kata Falcão":[1190,mo,`
    float2 q=float2(abs(p.x),p.y+.11*h);
    v=folha(gira(q-float2(.44,-.11),.59),.5)+folha(gira(q-float2(.46,.045),.27),.36);
    c=los(p,float2(.102,.33));`,"selo"],"Kata Tigre":[1080,"1.,.43,.07",`
    float2 q=float2(abs(p.x)-.61,p.y);
    v=garra(gira(q,-.28),.52);
    c=.39*garra(gira(q,-.28),.46)*h;`]},lo=a=>Object.hasOwn(ko,a),le=new Map,xl=new Set(["Surto Elemental","Munições Rúnicas","Isca Elemental","Indulgência e Julgamento","Arma Abençoada"]);function Ss(a,t){return!xl.has(a)||!/^#[0-9a-f]{6}$/i.test(t)?ko[a][1]:t.slice(1).match(/../g).map(e=>(parseInt(e,16)/255).toFixed(3)).join(",")}function Le(a,t=!1){const e=(t?"ativo:":"entrada:")+a;if(le.has(e))return le.get(e);const[,,,o]=ko[a],n=fr+`
  uniform float3 pigmento;
  ${t?"uniform float time;uniform float2 size;":"uniform float prog;uniform float budget;uniform float lado;"}
  half4 main(float2 coord){
    float2 p=(coord/${t?"size":"lado"}-.5)*2.;
    ${t?`
    float t=time,h=.5+.5*sin(3.*t),u=.56,k=1.,op=.82,budget=0.;
    ${o==="selo"?"p=(p+float2(0.,.72))/.37;":o==="arma"?"p=(p-float2(.65,-.22))/.48;":""}
    `:`
    float u=prog,t=prog*${(ko[a][0]/1e3).toFixed(3)};
    float h=sino(fase(u,.18,.77)), k=sai(fase(u,.19,.67));
    float op=smoothstep(.0,.21,u)*(1.-smoothstep(.59,1.,u));
    p/=.59-.14*sino(fase(u,.0,.19))+.44*k;
    `}
    float r=length(p);
    if(r>1.1)return half4(0.);
    float a=atan(p.y,p.x+.00001),v=0.,c=0.;
    ${ko[a][2]}
    ${t?"":`
    float fim=fase(u,.39,1.);
    v+=.33*brilho(r-.36-.57*sai(fim),.017)*sino(fim);
    `}
    float3 rgb=saturate(pigmento*max(0.,v)+mix(pigmento,float3(1.),.78)*max(0.,c))*op*(1.-smoothstep(.92,1.,r));
    return half4(half3(rgb),half(max(rgb.r,max(rgb.g,rgb.b))));
  }`;return le.set(e,n),n}const Cs=a=>{const[t,e,o]=a.split(",").map(Number);return{x:t,y:e,z:o}},Ls=a=>[...new Map(a.destinos.map(t=>[t.id||t.x+","+t.y,t])).values()];function $e(a,t){const e=(a.r||.5*t)*3.38;return{tok:a.id,lado:e,position:{x:a.x-e/2,y:a.y-e/2}}}function bl(a,t,e,o,s,n){const r=Cs(Ss(e.n,n));for(const[i,f]of Ls(o).entries()){const l=$e(f,s);a.push({id:t+":classe:"+i,tok:f.id,tipo:"aura",sksl:e.n,uni:[{name:"pigmento",value:r}],...l.position,w:l.lado,z:1,camada:"ATTACHMENT"})}}const gl={"Segredo Espinhoso":1,"Disparo Arrastado":2,"Disparo Rasteiro":3,"Disparo Preciso":3,"Disparo Desarmante":3,Tensionar:3,"Munições Rúnicas":4},yl=fr+`
uniform float prog,budget,lado,tipo;
uniform float2 eixo;
uniform float3 pigmento;
half4 main(float2 coord){
  float2 p=(coord/lado-.5)*2.;
  float x=dot(p,eixo),y=dot(p,float2(-eixo.y,eixo.x));
  float v=brilho(y,.022)*sino(fase(x,-.94,.52));
  float c=los(float2(x-.48,y),float2(.29,.09));
  if(tipo>3.5)v+=mira(float2(x+.06,y),.26,6.);
  float3 rgb=(pigmento*v+float3(1.)*c)*sino(fase(prog,.02,.56));
  return half4(half3(rgb),half(max(rgb.r,max(rgb.g,rgb.b))));
}`,vl=fr+`
uniform float prog,budget,tipo,largura;
uniform float2 inicio,fim;
uniform float3 pigmento;
half4 main(float2 coord){
  float2 delta=fim-inicio, q=coord-inicio;
  float len=max(.01,length(delta));
  float x=dot(q,delta)/(len*len);
  float y=dot(q,float2(-delta.y,delta.x))/(len*largura);
  float k=sai(fase(prog,.08,.51));
  if(x<0.||x>k)return half4(0.);
  float curva=tipo<1.5?.64*sin(14.*x-8.*prog)*(1.-.7*k):.12*(1.-k);
  y-=curva*sino(x);
  float v=brilho(y,.109);
  float c=tipo<1.5?los(float2(fract(x*9.)-.5,abs(y)-.2),float2(.36,.29)):.48*brilho(y+.06*sin(x*80.),.05);
  float3 rgb=saturate(pigmento*v+float3(.83,1.,.62)*c)*sino(fase(prog,.04,.88));
  return half4(half3(rgb),half(max(rgb.r,max(rgb.g,rgb.b))));
}`;function ql(a,t,e,o,s){const n=t.x-a.x,r=t.y-a.y,i=Math.hypot(n,r);if(i<.2*e)return;const f={x:n/i,y:r/i},l=e*1.55;if(o<=2){if(i>=16*e)return;const c=.24*e,p={x:Math.min(a.x,t.x)-c,y:Math.min(a.y,t.y)-c},d=h=>({x:h.x-p.x,y:h.y-p.y});return{shader:vl,position:p,largura:Math.abs(n)+2*c,altura:Math.abs(r)+2*c,uni:{tipo:o,pigmento:s,largura:c,inicio:d(a),fim:d(t)}}}const u=c=>{const p=Math.max(0,Math.min(1,(c-.09)/.4));return{x:a.x+n*p-l/2,y:a.y+r*p-l/2}};return{shader:yl,position:u(0),lado:l,uni:{tipo:o,pigmento:s,eixo:f,lado:l},mover:(c,p)=>{c.position=u(p)}}}function wl(a,t,e,o,s=!1){const n=a.n,r=ko[n][0],i=Cs(Ss(n,o)),f=Ls(t),l=gl[n],u=l&&f.length===1&&ql(t.de,f[0],e,l,i),c=f.map(p=>{const d=$e(p,e);return{...d,shader:Le(n),ms:r,uni:{lado:d.lado,pigmento:i,budget:s?3:8},fase:u?h=>Math.max(0,(h-.33)/.67):void 0}});if(u&&c.push({...u,ms:r}),["Kiai","Grito de Guerra"].includes(n)&&!f.some(p=>p.id===t.de.id)){const p=$e(t.de,e);c.unshift({...p,shader:Le("Kiai"),ms:r,uni:{lado:p.lado,pigmento:i}})}return c}const $s={Kettō:["1.,.19,.12",`
    // Dois gumes com guarda e punho. Selo acima do retrato depois do choque.
    float2 q=(p+float2(0.,.79*repouso))/(1.-.73*repouso);
    float2 b=float2(abs(q.x),q.y);
    float x=(b.x+b.y)*.7071, y=(b.x-b.y)*.7071;
    float tinta=0.;
    for(int i=0;i<2;i++){
      float a=(i==0?x:-y), l=(i==0?y:-x);
      float fioX=a+.045*l*l;
      tinta+=fio(fioX,.055)*smoothstep(-.66,-.6,l)*(1.-smoothstep(.46,.72,l))
        +fio(l+.31,.05)*(1.-smoothstep(.12,.19,abs(a)));
    }
    v=tinta+.38*onda(q,.69+.03*sin(t*3.),.022);
    core=.74*tinta;`],[Po[0]]:["1.,.61,.22",`
    // Oito placas facetadas que se assentam em torno do token.
    float a=mod(ang+.3927,.7854)-.3927;
    float2 q=r*float2(cos(a),sin(a));
    float d=max(abs(q.x-.741-.012*sin(2.*t))-.046,abs(q.y)+.62*abs(q.x-.74)-.245);
    v=.47*(1.-smoothstep(-.01,.01,d))+brilho(d,.012);
    core=.62*fio(d,.012)*smoothstep(.73,.79,q.x);`],[Po[1]]:["1.,.21,.035",`
    // Línguas montantes nas laterais.
    float x=abs(p.x)+.028*sin(14.*p.y+7.*t);
    float h=sino(fase(p.y,-.65,.49));
    float f=h*(.072+.046*sin(31.*x+5.*p.y+8.*t));
    v=h*(1.-smoothstep(f,f+.035,abs(x-.76+.31*p.y*p.y)));
    core=h*brilho(x-.72+.31*p.y*p.y,.025);
    v+=.53*brilho(fract(11.*x)-.5,.05)*sino(fase(x,.62,.9))*fio(p.y+.72*fract(t*.62+x*5.),.052);`],[Po[2]]:[".36,1.,.76",`
    // Três correntes com pontas afiladas e órbitas desencontradas.
    float h=fract((ang+2.2*t)*.477465);
    v=sino(h)*brilho(r-.68-.17*h,.025);
    core=.88*h*sino(h)*brilho(r-.73-.11*h,.012)+.44*brilho(r-.74+.074*sin(ang*2.-t*3.),.008);`],[Po[3]]:[".57,.31,1.",`
    // Descargas laterais quebradas e bifurcadas, com pausa entre pulsos.
    float2 q=float2(p.y+.5,abs(p.x)-.75+.31*p.y*p.y);
    float pulso=pow(.5+.5*cos(5.*t),4.);
    v=raio(q,2.*t+pulso*3.)*(.72+pulso);
    core=v*.84;
    v+=.55*brilho(q.y,.053)*sino(q.x);`],[Po[4]]:[".09,.54,1.",`
    // Ondas em contrafase com espuma nas cristas.
    float a=ang*4.+2.6*t;
    float h=.745+.052*sin(a)+.021*sin(2.*a);
    v=.76*brilho(r-h,.053)+.56*brilho(r-.74+.048*sin(3.*ang-2.*t),.025);
    core=brilho(r-h-.021,.014)*(.59+.4*cos(a));
    v+=brilho(r-h-.075,.021)*pow(.5+.5*cos(ang*12.+2.6*t),12.);`]};function zl([a,t],e){return ka+(e?"uniform float time; uniform float2 size;":"uniform float prog; uniform float lado; uniform float budget;")+`
  half4 main(float2 coord){
    float2 p=(coord/${e?"size":"lado"}-.5)*2.;
    ${e?"float repouso=1., t=time, op=.92;":`
    float repouso=0.,t=prog*1.25,op=sino(prog);
    float abrir=sai(fase(prog,.18,.59));
    p/=.66-.16*sino(fase(prog,0.,.18))+.42*abrir;
    `}
    float r=length(p);
    if(r>1.26)return half4(0.);
    float ang=atan(p.y,p.x+.00001);
    float v=0.,core=0.;
    ${t}
    ${e?"":`
    float choque=fase(prog,.28,1.);
    v+=onda(p,.38+.54*sai(choque),.024)*sino(choque);
    core+=particulas(p,choque,budget);`}
    float3 rgb=clamp(float3(${a})*v+float3(.88,.93,1.)*core,0.,1.)*op;
    return half4(half3(rgb),half(max(rgb.r,max(rgb.g,rgb.b))));
  }`}const He=a=>Object.hasOwn($s,a),Hs=a=>Object.fromEntries(Object.entries($s).map(([t,e])=>[t,zl(e,a)])),Ml=Hs(!0),Al=Hs(!1);function Vs(a,{de:t,destinos:e}){return(a.n==="Kettō"?[t,...e.filter(s=>s.id&&s.id!==t.id).slice(0,1)]:[t]).map(s=>{const n=3.22*s.r;return{tok:s.id,lado:n,position:{x:s.x-n/2,y:s.y-n/2},uni:{lado:n},shader:Al[a.n],ms:860}})}function kl(a,t,e,o){for(const s of Vs(e,o))a.push({id:t+":"+s.tok,tok:s.tok,tipo:"aura",sksl:e.n,uni:[],...s.position,w:s.lado,z:1,camada:"ATTACHMENT"})}const $a=Na+"/espirito",tt=Na+"/preparar-espirito",Ds={Céus:{pv:6,extra:10,ca:15,atr:[10,16,13,8,14,11],desl:6},Planícies:{pv:8,extra:12,ca:14,atr:[16,14,15,9,14,10],desl:12},Mares:{pv:12,extra:15,ca:13,atr:[14,12,16,9,14,10],desl:6}},jl={Ar:"Vórtex",Eletricidade:"Investida Eletrizante",Fogo:"Combustão Ígnea",Terra:"Proteção Térrea",Água:"Forma Aquosa"},Br=a=>Math.min(5,Math.max(1,Math.ceil(ki(a,ks("gaia-invoca"))/2))),Fs=a=>Number.isInteger(a)&&a>=1&&a<=5;function Gs(a){if(!nr(Q,a)||!Fs(a.cm))throw Error("Besta, mana ou categoria inválida.");const t=Ds[a.besta],e=a.cm;return{pv:t.pv+t.extra*(e-1),ca:t.ca+e,usos:a.besta==="Céus"?e:Math.ceil(e/2),poder:jl[a.mana]}}function Nl(a,t,e){const{pv:o,ca:s,usos:n,poder:r}=Gs(a),{atr:[i,f,l,u,c,p],desl:d}=Ds[a.besta],h=ys.find(([x])=>x===a.mana)[1],m=li(t).sv;return{...Me(),pv:o,pvm:o,ca:s,pm:0,pmm:0,mana:[a.mana],jog:[...e?.jog??t.jog??[]],vis:e?.vis??t.vis??"",baseManual:{for:i,des:f,con:l,int:u,sab:c,car:p,desl:d},besta:{id:a.id,cm:a.cm,n:a.besta,sv:m},rec:[{id:"besta",n:r,v:n,m:n,cor:h}]}}function Il(a,t,e,o){if(!a||a.id===t.id||!["MOUNT","CHARACTER","PROP"].includes(a.layer))return"Escolha outra miniatura ou uma casa livre.";const s=a.metadata?.[V];return da(a,s,e,o)?a.metadata?.[$a]||a.metadata?.[tt]||s?.efx?.some(n=>n.espirito)?"Esta miniatura já participa de uma invocação.":"":"Escolha uma miniatura que você possa editar."}function El(a,t,e){const o=Math.floor(t.x/e),s=Math.floor(t.y/e);return a.some(n=>{if(!["CHARACTER","MOUNT"].includes(n.layer)&&!(n.layer==="PROP"&&n.metadata?.[V]))return!1;const r=ta(n,e);return r.x<=o&&o<r.x+r.n&&r.y<=s&&s<r.y+r.n})}function Rl(a,t){const e="Besta "+(a.besta==="Planícies"?"das ":"dos ")+a.besta+" · "+a.mana,o={width:256,height:256,url:new URL("espirito.png",location.href).href,mime:"image/png"};return gs(o,{dpi:256,offset:{x:128,y:128}}).name(e).layer("CHARACTER").position(a.pontos[0]).visible(t.visible).metadata({[tt]:a.id}).build()}function Tl(a,t,e,o){const s=a.metadata[V]??null;a.metadata[$a]={origem:t.id,token:a.id,id:e.id,criado:!e.miniatura,anterior:s?JSON.parse(JSON.stringify(s)):null},a.metadata[V]=Nl(e,o,s),delete a.metadata[tt]}const fe=(a,t)=>!!a&&a.metadata?.[$a]?.token===a.id&&a.metadata[$a].id===t,ce=(a,t)=>a.n===Q&&a.id===t.id&&a.espirito===t.token;function Ol(a,t){const e=new Set,o=n=>n&&da(n,n.metadata[V],t(),a.player.id);async function s(n,r=!1){const[i,f]=[n.origem,n.token],l=await a.scene.items.getItems([i,f]),u=l.find(h=>h.id===i),c=l.find(h=>h.id===f),p=u?.metadata?.[V]?.efx?.some(h=>ce(h,n)),d=fe(c,n.id)&&c.metadata[$a].origem===i;if(p){if(r||!o(u)||d&&c.metadata[V]?.pv>0)return;await a.scene.items.updateItems([i],h=>{const m=h[0]?.metadata[V];o(h[0])&&m?.efx&&(m.efx=m.efx.filter(x=>!ce(x,n)))}),d&&await s(n,!0);return}!d||!o(c)||(c.metadata[$a].criado?await a.scene.items.deleteItems([f]):await a.scene.items.updateItems([f],h=>{const m=h[0];if(!fe(m,n.id)||!o(m))return;const x=m.metadata;x[$a].anterior?x[V]=JSON.parse(JSON.stringify(x[$a].anterior)):delete x[V],delete x[$a]}))}return function(r){let i;const f=u=>(i??(i=new Map(r.map(c=>[c.id,c])))).get(u);function l(u){e.has(u.token)||(e.add(u.token),s(u).catch(console.warn).finally(()=>e.delete(u.token)))}for(const u of r){const c=u.metadata?.[$a];c?.token===u.id&&o(u)&&!f(c.origem)?.metadata?.[V]?.efx?.some(p=>ce(p,c))&&l(c);for(const p of u.metadata?.[V]?.efx||[]){if(!p.espirito||p.n!==Q||!o(u))continue;const d=f(p.espirito);(!fe(d,p.id)||!(d.metadata[V]?.pv>0))&&l({origem:u.id,token:p.espirito,id:p.id})}}}}async function Pl(a,t,e,o,s){const n=a.scene.items,r=!e.miniatura;let i;if(r){if(El(await n.getItems(),e.pontos[0],o))return"A casa está ocupada. Escolha outra ou toque na miniatura.";i=Rl(e,t),await n.addItems([i]),e.espirito=i.id,e.alvos=[i.id]}let f=!1,l=!1;try{if(await n.updateItems([t.id,e.espirito],u=>{const c=u.find(p=>p.id===e.espirito);!c||r&&c.metadata?.[tt]!==e.id||(l=s(u))}),f=l,!l)return"A miniatura ficou indisponível. Confira a seleção e as permissões."}finally{if(r&&!f){const[u]=await n.getItems([i.id]);u?.metadata?.[tt]===e.id&&await n.deleteItems([i.id])}}}const Sl=ka+`
// Ponta afilada, do raio w em a até zero em b.
float ponta(float2 p,float2 a,float2 b,float w){
  float2 v=b-a;
  float t=sat(dot(p-a,v)/max(.0001,dot(v,v)));
  return length(p-a-v*t)-w*(1.-t);
}
float oval(float2 p,float2 centro,float2 escala,float raio){
  return length((p-centro)*escala)-raio;
}
float risco(float d){return 1.-smoothstep(-.006,.008,d);}
`,Ur=`
  p.y+=.047*sin(3.5*h)-.23*(1.-abrir);
  float2 q=float2(abs(p.x),p.y);
  float voo=.5+.5*cos(4.1*h);
  float2 asa=float2(q.x/(.27+.73*abrir),q.y+q.x*(.24*voo-.16));
  float peito=oval(q,float2(0.,.035),float2(1.,.51),.126);
  float dorso=ponta(q,float2(.035,.13),float2(.155,.56),.074);
  float leme=ponta(q,float2(0.,.17),float2(.03,.64),.085);
  float bico=min(length(q+float2(0.,.226))-.098,ponta(q,float2(0.,-.276),float2(0.,-.407),.062));
  float penas=ponta(asa,float2(.15,-.05),float2(.49,-.21),.136);
  float nervo=0.;
  for(int i=0;i<6;i++){
    float j=float(i);
    float2 a=float2(.34-.031*j,-.111+.041*j);
    float2 b=float2(.89-.073*j-.006*j*j,-.43+.194*j-.009*j*j);
    float pluma=ponta(asa,a,b,.092-.005*j);
    penas=min(penas,pluma);
    nervo=max(nervo,risco(ponta(asa,mix(a,b,.13),b,.013)));
  }
  forma=min(min(peito,bico),min(min(dorso,leme),penas));
  linhas=.75*nervo+.56*brilho(peito,.011)*fio(q.y,.21);
  linhas+=risco(ponta(q,float2(.042,-.236),float2(.088,-.197),.016));
  linhas+=.82*risco(ponta(q,float2(0.,-.024),float2(.085,-.117),.019));
  linhas+=.64*risco(ponta(q,float2(0.,.155),float2(.075,.045),.019));
`,Kr=`
  float pouso=sino(fase(abrir,.23,1.));
  p.y+=.18*pouso;
  float2 q=float2(abs(p.x),p.y);
  float2 a=q-float2(0.,.026*sin(3.4*h));
  float juba=oval(a,float2(0.,-.09),float2(1.,.84),.372);
  juba=min(juba,ponta(a,float2(.28,-.088),float2(.54,.17),.119));
  juba=min(juba,ponta(a,float2(.33,-.16),float2(.55,-.05),.077));
  float perna=ponta(q,float2(.255,.134),float2(.326,.73),.132);
  float pata=oval(q,float2(.3,.424),float2(.78,1.2),.101);
  float pe=max(.32-q.y,pata);
  forma=min(juba,min(pe,max(perna,q.y-.43)));
  float orelha=ponta(a,float2(.229,-.34),float2(.37,-.665),.104);
  float face=min(oval(a,float2(0.,-.228),float2(1.,1.07),.273),
                 ponta(a,float2(.07,-.171),float2(0.,.206),.186));
  face=min(face,ponta(a,float2(.175,-.19),float2(.355,.009),.109));
  forma=min(forma,min(face,orelha));
  float focinho=oval(a,float2(0.,.048),float2(.77,1.46),.049);
  float olho=ponta(a,float2(.096,-.184),float2(.224,-.262),.026);
  float testa=ponta(a,float2(0.,-.345),float2(0.,-.237),.028);
  float presa=ponta(a,float2(.128,-.115),float2(.062,.047),.018);
  linhas=.75*brilho(face,.012)+.7*risco(ponta(a,float2(.235,-.366),float2(.34,-.594),.042));
  linhas+=1.45*risco(olho)+.43*brilho(olho,.037)+risco(testa)+.72*risco(presa);
  linhas+=.78*risco(ponta(a,float2(.02,.264),float2(.223,.026),.027));
  linhas+=.65*fio(abs(q.x-.312)-.046,.016)*fio(q.y-.478,.061);
  sombra=.73*risco(face)+.27*risco(focinho);
  linhas+=.7*brilho(focinho,.01);
  magia+=.59*brilho(oval(q,float2(0.,.478),float2(1.,4.),.65),.034)*sino(fase(abrir,.53,1.));
`,Cl=`
  p.x+=.077*sin(3.8*h-5.*p.y)*smoothstep(-.4,.72,p.y);
  float2 q=float2(abs(p.x),p.y);
  float2 asa=q;
  asa.y-=.19*q.x*sin(h*3.4-4.*q.x)+.29*q.x*q.x;
  float barbatana=ponta(asa,float2(.097,-.067),float2(.832,-.391),.289);
  float leque=ponta(asa,float2(.14,-.08),float2(.086,.344),.196);
  float chifre=ponta(q,float2(.147,-.31),float2(.089,-.561),.064);
  float cauda=ponta(q,float2(0.,.093),float2(0.,.804),.075);
  forma=min(min(barbatana,leque),min(cauda,chifre));
  float dorso=oval(q,float2(0.,-.032),float2(1.,.5),.132);
  linhas=.56*brilho(dorso,.014)+risco(length(q-float2(.193,-.284))-.024);
  linhas+=.83*risco(ponta(asa,float2(.117,-.19),float2(.671,-.335),.028));
  linhas+=.69*risco(ponta(asa,float2(.134,-.052),float2(.564,-.217),.023));
  linhas+=.58*risco(ponta(asa,float2(.113,.092),float2(.377,-.058),.017));
  linhas+=.95*risco(oval(q,float2(0.,-.134),float2(1.,.41),.041));
  sombra=.64*risco(dorso);
`,Ll={Ar:[Ur," .17,.77,.88"," .83,1.,.95",`
    // Duas correntes em torno das asas, sentidos opostos.
    float2 v=float2(p.x,p.y*1.48);
    float2 vento=float2(cos(h*3.),sin(h*3.));
    float arco=dot(v,vento);
    magia+=brilho(length(v)-.773+.113*arco,.011)*sat(.54+arco);
    magia+=brilho(length(v)-.856-.09*arco,.017)*sat(.33-arco);
    magia+=.59*brilho(length(v)-.755-.13*arco,.008)*sat(.22-arco);
  `],Eletricidade:[Ur," .39,.29,1."," .76,.97,1.",`
    float t=floor(h*8.);
    float2 v=float2(q.x,q.y+.6*q.x-.06);
    magia+=raio(v,t*3.1)*(.74+.52*sin(17.*h+5.*p.x));
    magia+=raio(float2(q.x,q.y-.52*q.x-.134),t*2.)*(.69+.56*cos(h*16.));
    linhas+=.86*risco(ponta(q,float2(.06,-.03),float2(.24,.238),.033));
  `],Fogo:[Kr,"1.,.19,.026","1.,.88,.34",`
    float2 v=q;
    v.x+=.034*sin(v.y*14.+h*7.)+.018*sin(23.*v.y+h*5.);
    float chama=ponta(v,float2(.398,-.036),float2(.576,-.5+.104*cos(6.*h)),.102);
    chama=min(chama,ponta(v,float2(.09,-.458),float2(.154,-.773+.08*sin(h*8.)),.084));
    magia+=.81*brilho(chama,.058)+.46*risco(chama);
    magia+=.48*brilho(juba,.086)*(.66+.34*sin(27.*v.x+13.*v.y+7.*h));
  `],Terra:[Kr," .76,.39,.109"," .92,1.,.47",`
    float2 v=q-float2(.551+.055*cos(h*2.),-.23+.063*sin(h*2.9));
    float pedra=max(abs(v.y+.4*v.x)-.117,abs(v.x-.32*v.y)-.072);
    v=q-float2(.596,.242+.072*cos(h*3.5));
    pedra=min(pedra,max(abs(v.x+.7*v.y)-.071,abs(v.y-.45*v.x)-.064));
    magia+=.79*brilho(pedra,.015)+.34*risco(pedra);
    float veio=abs(q.x-.32+.039*abs(fract(5.*q.y)-.5)*4.);
    linhas+=risco(forma)*fio(veio,.017)*fio(q.y-.16,.23)*(.73+.24*sin(h*4.));
  `],Água:[Cl," .046,.404,1."," .33,1.,.98",`
    float pulso=fract(.52*h);
    magia+=.56*brilho(length(p)-.25-.65*pulso,.017)*sino(pulso);
    for(int i=0;i<3;i++){
      float j=float(i),u=fract(h*.51+.33*j);
      float2 bolha=q-float2(.36+.26*u+.06*sin(h*4.+j),.56-u*1.07);
      magia+=.76*brilho(length(bolha)-.023-.031*u,.01)*sino(u);
    }
  `]};function Jr([a,t,e,o],s){return Sl+(s?`uniform float2 size;
uniform float time;`:`uniform float prog;
uniform float budget;
uniform float fim;
uniform float lado;`)+`
half4 main(float2 coord){
  float2 p=(coord/${s?"size":"lado"}-.5)*2.;
  float r=length(p);
  if(r>=1.)return half4(0.);
  ${s?"float h=time,abrir=1.,op=1.,residuo=0.;":`
  float faseBesta=fim>.5?1.-prog:prog;
  float h=fim>.5?.78*prog:1.68*(prog-1.);
  float abrir=smoothstep(.09,.89,faseBesta);
  float op=smoothstep(.23,.61,faseBesta);
  float residuo=particulas(p,fim>.5?prog:1.-prog,budget)
    +brilho(r-.82*(1.-abrir),.022)*sino(abrir)
    +1.18*brilho(r,.13)*sino(fase(faseBesta,0.,.6));
  p/=.48+.52*abrir;`}
  float forma=1.,linhas=0.,magia=0.,sombra=0.;
  ${a}
  ${o}
  float2 brilhoBesta=float2(.87+.13*cos(3.7*h),.91+.09*sin(4.5*h));
  float luzBorda=brilho(forma,.013);
  float aura=brilho(forma,.064);
  float dentro=risco(forma);
  float tinta=dentro*(.34+.16*cos(8.*p.y-2.8*h))*(1.-sombra);
  float forte=linhas+.84*luzBorda+.67*magia;
  float suave=tinta+.47*aura+magia;
  float3 rgb=float3(${t})*(op*suave*brilhoBesta.x+residuo)
    +float3(${e})*(op*forte*brilhoBesta.y+residuo*.78);
  rgb=clamp(rgb,0.,1.);
  float alpha=max(.86*op*dentro,max(rgb.x,max(rgb.y,rgb.z)));
  return half4(half3(rgb),half(alpha))*half(1.-smoothstep(.87,1.,r));
}`}function _r([,a,t],e){return ka+(e?"uniform float2 size; uniform float time;":"uniform float lado; uniform float prog; uniform float fim; uniform float budget;")+`
half4 main(float2 coord){
  float2 p=(coord/${e?"size":"lado"}-.5)*2.;
  float r=length(p);
  if(r<.48||r>.96)return half4(0.);
  ${e?"float t=time,a=1.;":`
    float t=fim>.5?.78*prog:1.68*(prog-1.);
    float a=smoothstep(0.,.8,fim>.5?1.-prog:prog);`}
  float2 u=float2(cos(t*1.3),sin(t*1.3));
  float2 v=float2(dot(p,u),dot(p,float2(-u.y,u.x)));
  float anelBesta=r-.818+.16*(1.-a);
  float vento=.39+.11*sin(t*3.)+.22*abs(v.x);
  float luz=brilho(anelBesta,.014)*vento+.17*brilho(anelBesta,.056);
  float ponto=brilho(length(float2(abs(v.x)-.81,v.y)),.036);
  float rastro=brilho(anelBesta+.029*sin(5.*v.x),.009)*sat(.52+v.x*v.y*2.);
  float3 c=(float3(${a})*luz+float3(${t})*(ponto+.45*rastro))
    *a*smoothstep(.48,.63,r)*(1.-smoothstep(.87,.96,r));
  c=clamp(c,0.,1.);
  return half4(half3(c),half(max(c.x,max(c.y,c.z))));
}`}const Ve={},De={};for(const[a,t]of Object.entries(Ll)){const e="natureza"+a;Ve[e]=Jr(t,!1),Ve["aura"+e]=_r(t,!1),De["aura"+e]=_r(t,!0),De[e]=Jr(t,!0)}function Ws(a,t,e){const o=nr(Q,{besta:a.besta,mana:a.mana??a.el}),s=a.espirito&&!a.encerrarNatureza?t.destinos.find(r=>r.id===a.espirito):t.pontos[0];if(!s||!o)return;const n=a.espirito?(a.miniatura?2.24:2.09)*(s.r||e/2):1.68*e;return{nome:(a.miniatura?"aura":"")+"natureza"+o.mana,tok:s.id,lado:n,position:{x:s.x-n/2,y:s.y-n/2}}}function $l(a,t,e){const o=Ws(a,t,e);if(!o)return[];const s=!!a.encerrarNatureza;return[{...o,shader:Ve[o.nome],ms:s?780:1680,uni:{lado:o.lado,fim:Number(s)},reserva:!0}]}function Hl(a,t,e,o,s){const n=Ws(e,o,s);n&&a.push({id:t+":natureza",tipo:"aura",tok:n.tok,sksl:n.nome,uni:[],...n.position,w:n.lado,z:1,camada:"ATTACHMENT"})}const Bs=ka+`
float2 girar(float2 p,float a){
  float2 v=float2(cos(a),sin(a));
  return float2(dot(p,v),dot(p,float2(-v.y,v.x)));
}
float4 tinta(float3 c,float a){return float4(c,1.)*sat(a);}
float4 sobre(float4 a,float4 b){return b+a*(1.-b.a);}
float4 espada(float2 p){
  float esp=min(.072-.017*p.x,.39*(1.20-p.x));
  float fioAco=max(abs(p.y)-esp,-p.x);
  float3 metal=mix(float3(.22,.29,.5),float3(.84,.94,1.),smoothstep(-.004,.004,p.y));
  metal+=.35*brilho(fioAco,.009)+.25*brilho(p.y,.008);
  float cabo=max(abs(p.x+.18)-.167,abs(p.y)-.035);
  float guarda=max(abs(p.x-.56*p.y*p.y)-.028,abs(p.y)-.213);
  float joia=length(p+float2(.34,0.))-.059;
  float4 arma=tinta(float3(.26,.13,.11),fio(cabo+.03,.045));
  arma=sobre(arma,tinta(min(float3(1.),metal),1.-smoothstep(-.009,.008,fioAco)));
  float ouro=min(guarda,joia);
  return sobre(arma,tinta(float3(1.,.66,.24)*(1.-.56*smoothstep(-.019,0.,ouro)),1.-smoothstep(-.006,.01,ouro)));
}
float4 faisca(float2 p,float r){
  if(r<=0.)return float4(0.);
  return tinta(float3(1.,.99,.86),fio(min(abs(p.x)+5.*abs(p.y),abs(p.y)+5.*abs(p.x)),r));
}
`,cr=Bs+`
uniform float prog;
uniform float budget;
uniform float lado;
`,Xr=a=>cr+`
uniform float elemento;
uniform float3 tom;
uniform float3 claro;
half4 main(float2 coord){
  float2 p=girar((coord/lado-.5)*2.52,-1.18)+float2(.42,0.);
  float t=prog,entrada=smoothstep(0.,.16,t),fim=1.-smoothstep(.74,1.,t);
  float x=p.x,y=p.y;
  float u=fase(t,.09,.72),ondaX=1.62*sai(u)-.19;
  float f=ondaX-x;
  float trecho=smoothstep(-.13,.09,x)*(1.-smoothstep(1.15,1.36,x))*smoothstep(-.09,.11,f);
  float ang=11.*x-15.*t;
  float giro=.164*sin(ang),d=y-giro;
  float r=abs(d);
  float4 cor=espada(p);
  float h=.44*brilho(y,.21);
  // A corrente reage à mana que já colore o efeito no token.
  if(elemento==0.)h+=brilho(d+.053*sin(31.*x-24.*t),.061+.038*sin(22.*x-33.*t));
  else if(elemento==1.)h+=brilho(r-.043,.02)+.39*fio(d,.075);
  else if(elemento==2.)h+=fio(abs(fract(7.*x-3.*t)-.5)*.25+r,.122);
  else if(elemento==3.)h+=brilho(d,.015)+.72*brilho(d-.066,.009);
  else if(elemento==4.)h+=brilho(d+.12*(abs(fract(x*6.+floor(t*13.)*.15)-.5)-.26),.018);
  else if(elemento==6.)h+=brilho(d,.028)+.5*fio(y,.15);
  else if(elemento==5.)h+=.73*fio(d,.12)+.55*brilho(r-.085,.013);
  else h+=brilho(d,.039);
  ${a===2?`
  // Uma contraespiral fecha losangos. Um selo nasce na ponta e se expande.
  h+=brilho(y+giro,.032)+.7*brilho(abs(y)-.235,.013);
  float v=fase(t,.42,.93);
  float2 q=girar(p-float2(1.07,0.),4.*v);
  float selo=(brilho(abs(q.x)+abs(q.y)-.44*sai(v),.018)+brilho(length(q)-.25*v,.012))*sino(v);
  cor=sobre(cor,tinta(claro,selo));
  `:""}
  cor=sobre(cor,tinta(mix(tom,claro,smoothstep(.65,1.54,h)),h*trecho));
  cor=sobre(cor,faisca(p-float2(ondaX,0.),.23*sino(u)));
  return half4(cor*entrada*fim);
}`,Qa="Golpe Veloz",Us="Golpe Elétrico",Ks=`
float zig(float x){return 4.*abs(fract(x)-.5)-1.;}
float trilha(float x,float s){
  return .061*zig(4.3*x+s)+.026*zig(11.*x-3.*s);
}
float4 plasma(float h){
  float3 cor=mix(float3(.28,.11,.99),float3(.29,.78,1.),smoothstep(.2,.73,h));
  return tinta(mix(cor,float3(.97,1.,1.),smoothstep(.76,1.33,h)),h);
}
float carga(float2 p,float s){
  float y=abs(p.y)-.12-trilha(p.x,s);
  return (.55*brilho(y,.069)+1.29*brilho(y,.014))*smoothstep(-.14,.03,p.x)*(1.-smoothstep(1.12,1.27,p.x));
}
`,Vl=cr+Ks+`
uniform float2 eixo;
half4 main(float2 coord){
  float2 z=(coord/lado-.5)*4.2;
  float2 p=float2(dot(z,eixo),dot(z,float2(-eixo.y,eixo.x)));
  float t=prog,s=floor(22.*t)*.317;
  float u=smoothstep(.27,.63,t),v=fase(t,.57,1.);
  float ang=-1.38+1.48*u+.32*smoothstep(.61,.86,t);
  float2 q=girar(p,ang)-float2(.37,0.);
  float op=smoothstep(0.,.11,t)*(1.-smoothstep(.64,.87,t));
  float frente=1.63*sai(fase(t,.04,.38))-.18;
  float h=carga(q,s)*smoothstep(-.03,.14,frente-q.x);
  float4 cor=espada(q);
  // O filamento acompanha o arco da lâmina e se prende à ponta.
  float a=atan(p.y,p.x+.00001);
  float r=length(p),cauda=ang-a;
  float arco=smoothstep(-.05,.09,cauda)*(1.-smoothstep(.16,1.24,cauda))*smoothstep(-1.48,-1.33,a);
  float d=r-1.56-trilha(a,s);
  h+=arco*(1.52*brilho(d,.021)+.66*brilho(d,.091)+.36*fio(r-1.38,.17))*smoothstep(.24,.45,t);
  cor=sobre(cor,plasma(h))*op;
  // Uma descarga local se bifurca e retrai, sem procurar outro alvo.
  float2 contato=p-float2(1.54,0.);
  if(v>0.&&v<1.){
    float raioMax=.54*sai(fase(v,0.,.32))*(1.-smoothstep(.46,1.,v));
    float choque=brilho(length(contato),.19);
    for(int i=0;i<6;i++){
      float j=float(i);
      if(j<budget){
        float2 b=girar(contato,j*2.4+.45);
        float y=b.y-trilha(b.x,s+j)*smoothstep(0.,.13,b.x);
        float ramo=abs(y)-.59*(b.x-.17);
        float alcance=raioMax*(.8+.16*cos(j*3.));
        choque+=(1.5*brilho(y,.016)+.84*brilho(ramo,.013))*smoothstep(0.,.07,b.x)*(1.-smoothstep(.74*alcance,alcance+.001,b.x));
      }
    }
    cor=sobre(cor,plasma(choque*sino(v)));
  }
  return half4(sobre(cor,faisca(contato,.46*sino(fase(t,.57,.78)))));
}`,Js=Ks+`
float4 veloz(float2 p,float pulso,float faseRaio,float op){
  float2 q=girar(p,-1.18+.21*pulso)+float2(.42,0.);
  float4 cor=float4(0.);
  for(int i=2;i>0;i--){
    float j=float(i);
    float2 b=q-float2(0.,-.15*j*pulso);
    float eco=espada(b).a*.31;
    cor=sobre(cor,tinta(float3(.43,.54,1.),(eco+.48*brilho(b.y,.023)*fio(b.x-.53,.68))*pulso));
  }
  cor=sobre(cor,espada(q));
  float h=carga(q,faseRaio)*(.61+.63*pulso);
  h+=.76*brilho(q.y+.034*sin(16.*q.x+faseRaio),.029)*fio(q.x-.61,.65);
  cor=sobre(cor,plasma(h));
  return sobre(cor,faisca(q-float2(1.19,0.),.16*pulso))*op;
}`,Dl=cr+Js+`
uniform float fim;
half4 main(float2 coord){
  float t=prog;
  float duplo=sino(fase(t,.03,.45))+sino(fase(t,.57,.91));
  float op=fim>.5?1.-smoothstep(.09,1.,t):smoothstep(0.,.23,t);
  return half4(veloz((coord/lado-.5)*2.52,fim>.5?sino(t):duplo,floor(t*18.)*.173,op));
}`,Fl=Bs+Js+`
uniform float time;
uniform float2 size;
half4 main(float2 coord){
  float u=fract(time*.41);
  float pulso=pow(.5-.5*cos(6.2831853*(u+3.*u*u)),3.);
  return half4(veloz((coord/size-.5)*2.52,.58*pulso,floor(time*11.)*.173,1.));
}`;function Gl(a,t,e,o){const{tok:s,lado:n,position:r}=Fe(e,o);a.push({id:t+":veloz",tok:s,...r,w:n,tipo:"aura",sksl:Qa,uni:[],z:1})}const _s={[Us]:[1250,Vl],[Qa]:[930,Dl],"Envolver Elemento I":[1300,Xr(1)],"Envolver Elemento II":[1550,Xr(2)]};function Fe(a,t){const e=a.r||t/2,o=2.52*e;return{tok:a.id,lado:o,position:{x:a.x+1.08*e-o/2,y:a.y-.1*e-o/2}}}function Wl(a,t,e,o,s,n){const[r,i]=_s[a.n];if(a.n===Us){const c=e.x-t.x,p=e.y-t.y,d=Math.hypot(c,p),h=d?{x:c/d,y:p/d}:{x:1,y:0},m=4.2*(t.r||o/2);return{tok:t.id,position:{x:t.x-m/2,y:t.y-m/2},ms:r,lado:m,shader:i,uni:{lado:m,eixo:h}}}if(a.n===Qa){const c=Fe(t,o);return{...c,ms:a.encerrarVeloz?490:r,shader:i,uni:{lado:c.lado,fim:+!!a.encerrarVeloz}}}const f=Fe(e,o),[l,u]=n.map(c=>{const[p,d,h]=ir(c);return{x:p,y:d,z:h}});return{...f,ms:r,shader:i,uni:{lado:f.lado,tom:l,claro:u,elemento:Di[a.el||s?.[0]]?.[0]??-1}}}const dt=ka+`
uniform float prog;
uniform float budget;
uniform float unidade;
uniform float2 inicio;
uniform float2 destino;
uniform float raioToken;
half4 main(float2 coord){
  float t=prog;
  float2 ab=destino-inicio;
  float dist=length(ab);
  float2 eixo=dist<.001?float2(1.,0.):ab/max(.001,dist);
  float2 orto=float2(-eixo.y,eixo.x);
  float2 v=coord/unidade-inicio;
  float2 p=float2(dot(v,eixo),dot(v,orto));
  float2 q=p-float2(dist,0.);
  float h=0.,c=0.;
`,ht="return luz(h,c);}",Yr={"Fissura no Ar":[1180,dt+`
  // A compressão vira um único corte côncavo. A fenda fecha das pontas ao centro.
  float a=fase(t,0.,.26),b=fase(t,.24,.55),u=fase(t,.52,1.);
  float frente=dist*b*b;
  float alto=.14+.38*a+.28*sino(b);
  float2 z=p-float2(frente,0.);
  float f=a*(1.-smoothstep(.54,.67,t));
  if((f<=0.||abs(z.y)>alto||z.x < -1.64||z.x>.45)&&
     (t<=.5||dot(q,q)>2.25))return half4(0.);
  if(f>0.){
    float d=z.x+.28*z.y*z.y/(alto*alto);
    h+=f*(1.1*corte(z,alto,.28,.092)+.62*rastro(d,0.,1.35)*sino(b)*(1.-smoothstep(.1,alto,abs(z.y))));
    c+=f*corte(z,alto,.28,.02);
    for(int i=0;i<3;i++){
      float k=float(i)+1.;
      float2 eco=z+float2(.17*k*(.1+sino(b)),0.);
      h+=.47*f*corte(eco,alto*(1.-.11*k),.19,.016);
    }
  }
  if(t<=.5)return luz(h,c);
  float2 r=float2(q.x*.91+q.y*.41,q.y*.91-q.x*.41);
  float rasgo=(1.-smoothstep(.58,1.,u))*smoothstep(.51,.57,t);
  float altura=.94*(1.-u*u);
  c+=1.55*rasgo*corte(r,altura,.045,.033*(1.-u));
  h+=rasgo*corte(r,altura,.045,.12);
  // Todos os estilhaços ficam entre o primeiro e o último raio, mais
  // a própria largura. Não avaliar os dez fora desse anel móvel.
  float distQ=length(q),largura=.09*(1.-u)+.016;
  if(distQ>=sai(u)*.38-largura&&distQ<=sai(u)*.893+largura)h+=particulas(q,u,budget);
  h+=.42*brilho(length(q),.39)*sino(fase(t,.5,.66));
 `+ht],"Passos Leves":[1560,dt+`
  float cair=smoothstep(.02,.55,t),laco=fase(t,.42,1.);
  float2 pe=v/raioToken;
  if(pe.y< -1.1)return half4(0.);
  float sopro=smoothstep(0.,.2,t)*(1.-smoothstep(.69,1.,t));
  for(int i=0;i<2;i++){
    float lado=float(i)*2.-1.;
    float2 z=pe-float2(lado*.32,.80);
    float y=.93*(1.-cair);
    float x=lado*(.17+.19*sin(5.*z.y+t*8.));
    float fluxo=sino(fase(z.y+y,-.94,.06))*(1.-cair);
    c+=sopro*brilho(z.x-x,.032)*fluxo;
    h+=sopro*brilho(z.x-x,.14)*fluxo;
    float2 r=float2(z.x,(z.y+y)*3.1);
    float faseLaco=.5+.5*dot(r,float2(lado*sin(t*13.),cos(t*13.)))/max(length(r),.00001);
    float la=sopro*cair*faseLaco;
    h+=la*onda(r,.36+.12*laco,.117);
    c+=la*onda(r,.36+.12*laco,.041);
  }
  float2 solo=float2(pe.x,4.*(pe.y-.91));
  h+=.54*onda(solo,.12+sai(laco),.09)*sino(laco);
 `+ht],Retorno:[1340,dt+`
  float recuo=smoothstep(.16,.79,t);
  float x=dist*(1.-recuo);
  if(abs(p.y)>.79||p.x<x-.72||p.x>x+2.)return half4(0.);
  float pulso=sino(fase(t,0.,.32));
  float2 z=q*float2(1.,2.);
  h+=pulso*onda(z,.46-.29*sai(fase(t,0.,.27)),.066);
  float giro=(1.-smoothstep(dist,dist+.14,p.x))*rastro(-p.x,-x,min(1.85,dist+.01))*smoothstep(0.,.13,t)*(1.-smoothstep(.78,.99,t));
  float a=(p.x-x)*7.-t*16.;
  float altura=.13*sin(a)*(.4+.6*sino(recuo));
  for(int i=0;i<2;i++){
    float lado=1.-2.*float(i);
    float y=p.y-lado*altura;
    h+=giro*brilho(y,.063);
    c+=giro*brilho(y,.016)*(.65+.35*lado*cos(a));
  }
  c+=estilhaco(p-float2(x,0.),.18)*sino(fase(t,.05,.91));
  float chegada=fase(t,.69,1.);
  h+=onda(p,.38*(1.-chegada),.065)*sino(chegada);
 `+ht],"Volí Tyfónas":[1510,dt+`
  float avance=fase(t,.23,.61);
  float ponto=avance*dist;
  float u=fase(t,.58,1.);
  float2 z=p-float2(ponto,0.);
  float forca=smoothstep(.01,.22,t)*(1.-smoothstep(.58,.73,t));
  bool funil=forca>0.&&abs(z.y)<.78&&z.x> -1.32&&z.x<.42;
  if(!funil&&(u<=0.||dot(q,q)>2.1))return half4(0.);
  if(funil)for(int i=0;i<7;i++){
    float j=float(i)/6.;
    float rot=t*29.+j*5.;
    float2 r=float2((z.x+j*(.2+.79*sino(avance)))*2.9,z.y);
    float l=.065+j*.37*(1.-.39*avance);
    float len=length(r);
    float borda=.52+.48*dot(r,float2(sin(rot),cos(rot)))/max(len,.00001);
    h+=forca*borda*brilho(len-l,.075);
    c+=forca*borda*brilho(len-l,.022);
  }
  if(u<=0.)return luz(h,c);
  float rr=sai(u);
  h+=sino(u)*(1.2*onda(q,rr,.105)+.55*onda(q,.76*rr,.042));
  c+=sino(u)*onda(q,rr,.021);
  c+=.8*particulas(q,u,budget);
 `+ht]},Bl=ka+`
uniform float time;
uniform float2 size;
half4 main(float2 coord){
  float2 v=(coord/size-.5)*3.;
  if(abs(v.y-.82)>.38||abs(v.x)>1.12)return half4(0.);
  float h=0.;
  float raio=.4+.03*sin(time*4.);
  float2 rot=float2(sin(time*3.),cos(time*3.));
  for(int i=0;i<2;i++){
    float lado=float(i)*2.-1.;
    float2 q=float2(v.x-.32*lado,(v.y-.82)*3.1);
    float len=length(q);
    float a=dot(q,float2(rot.x,lado*rot.y))/max(len,.00001);
    h+=brilho(len-raio,.06)*(.53+.45*a);
  }
  return luz(h,h*.32);
}`;function Ul(a,t,e,o){const s=e.x-t.x,n=e.y-t.y,r=Math.hypot(s,n)/o,i=Math.max(.2,(t.r||o*.5)/o),f=a==="Retorno",l=a==="Fissura no Ar",u=r>0,c=(v,w,M)=>Math.min(1,Math.max(0,(v-w)/(M-w)));function p(v){if(!u)return 0;if(l){const w=c(v,.24,.55)**2,M=Math.max(0,Math.min(.5*(1-w),(.12*r-.55)/r));return Math.max(0,w-.21/r+M*c(v,.47,.51))}if(f){const w=c(v,.16,.79);return Math.min(1,1-w*w*(3-2*w)+.62/r)}return c(v,.23,.61)}const d=o*(a==="Passos Leves"?1.55*i:f?Math.max(1.49,.16*r+.13):l?Math.max(1.54,.12*r+.97):Math.max(1.48,.08*r+.34)),h=v=>({x:t.x+s*v-d,y:t.y+n*v-d}),m=(v,w)=>({x:(v.x-w.x)/o,y:(v.y-w.y)/o}),x=h(p(0)),y={prog:0,budget:10,unidade:o,inicio:m(t,x),destino:m(e,x),raioToken:i};function q(v,w){const M=h(p(w));v.position=M,v.uniforms.find(z=>z.name==="inicio").value=m(t,M),v.uniforms.find(z=>z.name==="destino").value=m(e,M)}return{position:x,uni:y,lado:2*d,mover:u?q:void 0}}const Xt="Lufada de Vento",Kl=`
uniform float time;
uniform float2 size;
uniform float2 eixo;
uniform float2 deslocamento;
half4 main(float2 coord){
  float2 p=coord/size+deslocamento;
  float x=dot(p,eixo),y=dot(p,float2(-eixo.y,eixo.x));
  // Véus largos com duas bordas de luz. A onda e os reflexos atravessam
  // as casas no mesmo sentido, sem partículas isoladas nas pontas.
  float u=x-time*1.72;
  float fase=2.85*u+.75*y;
  float onda=sin(fase)+.41*sin(4.3*u-1.8*y);
  float faixa=1.62*y+.205*onda+.075*sin(1.8*u+3.*y);
  float k=floor(faixa);
  float v=fract(faixa)-.5;
  float pulso=.5+.5*cos(2.18*u+2.41*k);
  float w=.064+.116*pulso;
  float dist=abs(v)-w;
  float veu=1.-smoothstep(-w,.06,dist);
  float crista=1.-smoothstep(.002,.035,abs(v-w));
  float linha=1.-smoothstep(.002,.022,abs(v+w*.91));
  float reflexo=1.-smoothstep(.003,.02,abs(v-w-.062));
  float brilho=(.20+.80*pulso)*(.52*crista+.29*linha+.22*reflexo);
  float nevoa=(.09+.15*pulso)*veu;
  float3 cor=float3(.39,.83,.95)*nevoa+float3(.84,.99,1.)*brilho;
  return half4(half3(cor),half(nevoa+brilho));
}`;function Jl(a,t,e,o,s){const n=s.ang*Math.PI/180,r={x:Math.cos(n),y:Math.sin(n)},[i,f]=s.o;for(const[l,u]of e)a.push({id:t+":vento:"+l+","+u,tipo:"aura",sksl:Xt,x:l*o,y:u*o,w:o,camada:"DRAWING",z:.25,uni:[{name:"eixo",value:r},{name:"deslocamento",value:{x:l-i,y:u-f}}]})}const ao="Lâmina de Fogo",Xs=ka+`
float semente(float x){return fract(31.73*fract(x*.351+.7)*fract(x*.612+.57));}
half4 forja(float h,float op){
  float a=smoothstep(.01,.39,h)*sat(op);
  float3 c=mix(float3(.74,.035,.009),float3(1.,.31,.015),smoothstep(.18,.7,h));
  c=mix(c,float3(1.,.84,.14),smoothstep(.6,1.,h));
  c=mix(c,float3(1.,.985,.83),smoothstep(1.,1.38,h));
  return half4(half3(c*a),half(a));
}
`,Ys=Xs+`
uniform float prog;
uniform float budget;
uniform float passo;
uniform float alcance;
uniform float corpo;
uniform float2 origem;
uniform float2 eixo;
// Estilhaços de brasa em faixas. Custo constante mesmo nas áreas maiores.
float brasas(float a,float r,float u,float n){
  // O centro varia entre .51 e .906 e a borda mede 1.6/22.
  // Fora dessa faixa a contribuição já seria zero.
  if(u<=0.||r<.43||r>.99)return 0.;
  float k=floor(a*n),h=semente(k);
  float v=fase(u,.17*h,.76+.24*h);
  float x=fract(a*n)-.5+.25*sin(6.*v+7.*h);
  float y=r-(.51+.32*h+.19*v-.12*v*v);
  float d=abs(x)*5.8+abs(y)*22.;
  return sino(v)*(1.-smoothstep(.42,1.6,d));
}
half4 main(float2 coord){
  float t=prog;
  float2 p=coord/passo-origem;
  float2 casa=floor(coord/passo)+.5-origem;
  float2 k=floor(abs(casa)+.75);
`,_l=Ys+`
  k=max(abs(casa)-corpo+.5,float2(0.));
  if(max(k.x,k.y)+floor(min(k.x,k.y)*.5)>alcance)return half4(0.);
  float r=length(p);
  float f=(r-corpo)/alcance;
  float op=smoothstep(.68,.97,r/corpo)*(1.-smoothstep(.9,1.,f));
  half4 resultado=half4(0.);
  if(op>0.){
    float a=atan(p.y,p.x+.00001);
    float u=sai(fase(t,.16,.64));
    float v=fase(t,.41,1.);
    float fogo=sin(12.*a+2.*sin(5.*a-9.*t)+f*4.-13.*t);
    float gume=u*(.79+.128*fogo+.063*cos(23.*a-12.*t));
    float anel=brilho((r-corpo)/corpo,.065)*sino(fase(t,0.,.32));
    float pulso=brilho(f-gume,.076)*sino(fase(t,.14,.75));
    float labareda=smoothstep(-.09,.12,f-v*.89)*(1.-smoothstep(gume-.15,gume+.02,f));
    float h=anel*1.47+pulso*.92+labareda*(.78+.17*fogo+.28*cos(f*11.-t*17.))*sino(fase(t,.14,.84));
    if(t>.41){
      float2 q=p+float2(0.,v*v*alcance*.28);
      float dist=(length(q)-corpo)/alcance;
      if(dist>=.43&&dist<=.99)
        h+=1.42*brasas(atan(q.y,q.x+.00001)/6.2831853+.5,dist,v,budget>4.?42.:20.);
    }
    resultado=forja(h,op);
  }
  return resultado;
}`,Zs=Ys+`
  if(dot(casa,eixo)<.707106*length(casa)||max(k.x,k.y)+floor(min(k.x,k.y)*.5)>alcance)return half4(0.);
  float2 z=float2(dot(p,eixo),dot(p,float2(-eixo.y,eixo.x)))/alcance;
  // Nos eixos da grade, a primeira casa tem só meia casa de cada
  // lado da palma. Abrir o leque depois dela para evitar pontas cortadas.
  if(abs(eixo.x*eixo.y)<.01){
    float abertura=alcance<=3.?1.55:1.14;
    if(alcance>1.)abertura+=.79*(1.-smoothstep(.94,1.42,z.x*alcance));
    z.y*=abertura;
  }
  float r=length(z);
  // borda já vale zero a partir de r=1 ou |a|=1.
  if(z.x<0.||r>=1.||abs(z.y)>z.x+.001)return half4(0.);
  float a=atan(z.y,z.x+.00001)*1.27323954;
  float borda=(1.-smoothstep(.86,1.,abs(a)))*(1.-smoothstep(.88,1.,r));
`,Xl=Zs+`
  half4 resultado=half4(0.);
  if(borda>0.){
    float u=sai(fase(t,.14,.46));
    float v=fase(t,.32,1.);
    float carga=sino(fase(t,0.,.29));
    float h=carga*(brilho(r,.14)*1.9+.67*fio(z.y,.024)*fio(z.x,.48));
    float raioFogo=.84+.081*sin(17.*a+4.*r)+.046*cos(31.*a-9.*t);
    float d=r-u*raioFogo;
    float f=1.-smoothstep(-.13,.01,d);
    float leque=f*smoothstep(-.13,.03,r-v*1.54)*sino(fase(t,.14,.71));
    h+=leque*(1.02-.53*r+.28*sin(22.*a+3.*r-6.*t))+.94*brilho(d,.048)*sino(fase(t,.14,.62));
    h+=1.55*brasas(.5*a+.5,r,v,budget>4.?19.:10.);
    resultado=forja(h,borda);
  }
  return resultado;
}`;function Zr(a){const t=(e,o)=>Math.sin(Math.PI*Math.max(0,Math.min(1,(a-e)/(o-e))));return{x:t(0,.42),y:t(.21,.91),z:t(.21,.77)}}const jt="uniform float3 envelopes;"+Zs+`
  half4 resultado=half4(0.);
  if(borda>0.){
    float u=sai(fase(t,.21,.84)),v=fase(t,.48,1.);
    float carga=envelopes.x;
    float h=brilho(r,.107)*2.*carga+brilho(r-.19*carga,.017)*carga;
    float curva=a+.106*sin(10.*r-14.*t+a*3.)+.088*sin(16.*r-16.*t-a*5.)*r;
    float pulso=cos(14.*curva+1.7*sin(5.*curva-8.*t));
    float ponta=u*(.81+.135*pulso+.066*cos(28.*curva+6.*t));
    float fluxo=smoothstep(-.22,.12,r-v*1.29)*envelopes.y;
    float faixa=(1.-smoothstep(ponta-.13,ponta+.015,r));
    float interno=sai(fase(t,.29,.79))*(.68+.18*sin(18.*curva+5.*r-13.*t));
    h+=fluxo*(faixa*(.76+.22*pulso-.36*r)+.71*(1.-smoothstep(interno-.19,interno,r)));
    h+=.71*brilho(ponta-r,.024)*envelopes.z;
    h+=1.36*brasas(.5*a+.5,r,v,budget>4.?29.:13.);
    resultado=forja(h,borda);
  }
  return resultado;
}`,Qs=Xs+`
half4 espada(float2 p,float t,float nivel){
  float y=dot(p,float2(.38,-.925))+.53;
  float x=dot(p,float2(.925,.38));
  if(abs(x)>.49||y<-.4||y>1.52||nivel<=0.)return half4(0.);
  float vivo=1.-smoothstep(nivel*2.-.58,nivel*2.-.38,y);
  float fioMetal=max(abs(x)-.066,abs(x)+.34*(y-1.09));
  float a=1.-smoothstep(-.009,.012,max(fioMetal,-y));
  float cabo=max(abs(x)-.043,abs(y+.19)-.16);
  float guarda=max(abs(x)-.221,abs(y-.84*x*x)-.035);
  float ouro=1.-smoothstep(-.006,.014,min(guarda,cabo));
  float d=x-.053*sin(10.*y-6.*t)-.04*sin(21.*y-9.*t);
  float v=sin(13.*y-7.*t+6.*x);
  float base=smoothstep(-.04,.12,y)*(1.-smoothstep(.85,1.48,y));
  float ponta=1.-smoothstep(1.08,1.48,y);
  float fogo=base*(1.-smoothstep(.04,.238+.062*v,abs(d)));
  float h=.45*brilho(x,.21)*ponta+fogo*(.97+.16*v)+.72*brilho(abs(x)-.068,.021)*a;
  float u=fract(.64*t);
  float brasa=abs(x-.24+.069*sin(7.*u))*33.+abs(y-.27-u)*12.;
  h+=1.42*sino(u)*(1.-smoothstep(.44,1.2,brasa));
  half4 cor=forja(h,vivo*smoothstep(-.4,-.1,y)*(1.-smoothstep(.28,.49,abs(x))));
  float3 liga=mix(float3(1.,.51,.12),float3(1.,1.,.86),smoothstep(-.012,.012,x));
  liga=mix(liga,float3(1.,.68,.21),ouro);
  float op=max(a,ouro)*vivo;
  return mix(cor,half4(half3(liga),1.),half(op));
}`,Yl={[ao]:Qs+`
uniform float time;
uniform float2 size;
half4 main(float2 coord){return espada((coord/size-.5)*2.16,time,1.);}
`},Zl=Qs+`
uniform float prog;
uniform float budget;
uniform float fim;
uniform float lado;
half4 main(float2 coord){
  float s=fim>.5?1.-prog:prog;
  return espada((coord/lado-.5)*2.16,prog, smoothstep(0.,1.,s));
}`,ur={"Estouro Flamejante":[1350,_l],"Explosão Ígnea":[1120,Xl],[ao]:[880,Zl],"Mãos Flamejantes":[1620,jt]};function an(a,t){const e=a.r||t/2,o=2.16*e;return{lado:o,tok:a.id,position:{x:a.x+1.04*e-o/2,y:a.y-.06*e-o/2}}}function Ql(a,t,e,o){if(!e?.id)return;const{lado:s,tok:n,position:r}=an(e,o);a.push({id:t+":fogo",tok:n,tipo:"aura",sksl:ao,uni:[],w:s,...r,z:1})}function af(a,t,e,o,s){const[n,r]=ur[a.n];if(a.n===ao){if(!t?.id)return[];const q=an(t,e),v=!!a.encerrarFogo;return[{...q,shader:r,ms:v?610:n,uni:{lado:q.lado,fim:Number(v)}}]}if(!s||!o.length||a.encerrarFogo)return[];const i=o.map(q=>q[0]),f=o.map(q=>q[1]),l=Math.min(...i),u=Math.min(...f),c=e*Math.max(Math.max(...i)-l+1,Math.max(...f)-u+1),p=s.blk?s.blk.n/2:0,[d,h]=s.o||[s.blk.x+p,s.blk.y+p],m=(s.ang||0)*Math.PI/180,x={passo:e,alcance:s.R,corpo:p,origem:{x:d-l,y:h-u},eixo:{x:Math.cos(m),y:Math.sin(m)}};r===jt&&(x.envelopes=Zr(0));const y=r===jt?(q,v)=>{q.uniforms.find(w=>w.name==="envelopes").value=Zr(v)}:void 0;return[{lado:c,position:{x:l*e,y:u*e},shader:r,ms:n,reserva:r===jt,uni:x,mover:y}]}const of={escudo:0,forca:1,fraco:2,invoca:3,transf:4,cura:5},tf={Ar:["0.16,0.72,0.73","0.87,1.0,0.99",`
    float giro=a-1.9*t+1.3*u;
    float vento=sin(giro*3.0);
    float fio=linha(u-.46-.20*vento,.032)+.55*linha(u-.59-.20*vento,.018);
    materia=fio*smoothstep(-.65,.55,cos(3.0*giro))+.18*onda(giro*6.0);
    grao=linha(q.y-.6*q.x*q.x,.045)*lente(q.x,.43);
  `],Água:["0.025,0.29,0.91","0.48,0.97,1.0",`
    float mar=.43+.13*sin(5.*a-2.6*t)+.08*sin(9.*a+1.8*t);
    materia=linha(u-mar,.065)+.38*linha(u-mar+.12,.034)+.22*lente(u-mar+.1,.24);
    float bolha=length(q*float2(1.,.86));
    grao=linha(bolha-.135,.035)+.8*lente(length(q+float2(.065,.07)),.05);
  `],Terra:["0.52,0.25,0.08","1.0,0.79,0.32",`
    float setor=floor(s*14.);
    float x=fract(s*14.)-.5;
    float placa=.31+.18*hash(setor)+.16*max(0.,sin(t*2.+setor));
    float veio=abs(x+.06*sin(19.*u+setor)+.07*sin(6.*u));
    materia=(.38*lente(u-placa,.2)+linha(u-placa-.10,.04))*lente(x,.47)
      +.8*linha(veio,.027)*lente(u-placa,.27);
    float2 pedra=abs(rodar(q,1.1*t+semente*6.));
    grao=(1.-smoothstep(.13,.16,max(pedra.x+.32*pedra.y, .9*pedra.y+.1*pedra.x)))*(.55+2.*pedra.x);
  `],Fogo:["0.97,0.12,0.008","1.0,0.87,0.23",`
    float chama=.4+.17*sin(11.*a+4.*t+3.*u)+.10*sin(19.*a-5.*t+u*4.)+.065*cos(29.*a+7.*t);
    materia=.85*lente(u-.18,chama+.13)+.58*linha(u-chama,.10);
    float2 brasa=q+float2(.04*sin(9.*t+4.*q.y),0.);
    grao=lente(length(brasa*float2(1.6,.49)),.14);
  `],Eletricidade:["0.38,0.15,1.0","0.78,0.93,1.0",`
    float disparo=floor(t*8.);
    float ruido=hash(floor(24.*s)+disparo*41.);
    float arco=.46+.17*tri(s*13.+disparo*.21)+.085*tri(s*39.-disparo*.3)+.11*(ruido-.5);
    materia=linha(u-arco,.048)+.6*linha(u-arco+.15*tri(9.*s),.025)+.28*lente(u-arco,.19);
    grao=linha(q.x-.12*tri(q.y*3.+disparo),.047)*lente(q.y,.30);
  `],Trevas:["0.27,0.023,0.47","0.78,0.32,1.0",`
    float v=a+1.3*t+3.6*u*u;
    float sombra=.5+.5*sin(4.*v+sin(7.*a-2.*t));
    materia=.84*sombra*sombra*lente(u-.43,.48)+.45*linha(u-.24-.1*sin(v*5.),.034);
    float eclipse=length(q);
    grao=lente(eclipse,.23)*smoothstep(.105,.15,length(q-float2(.075,-.06)));
  `],Luz:["1.0,0.58,0.05","1.0,1.0,0.89",`
    float raios=pow(onda(12.*a-.86*t),9.);
    materia=.8*linha(u-.31,.032)+raios*lente(u-.46,.53)+.28*lente(u-.23,.23);
    grao=estrela(q,.35);
  `],Criação:["0.93,0.15,0.46","1.,.84,.98",`
    float florescer=.5+.5*sin(1.8*t);
    float petala=pow(onda(7.*a+.74*t),.65);
    float borda=.22+petala*(.27+.3*florescer);
    materia=linha(u-borda,.05)+.4*lente(u-.68*borda,.22)+.58*linha(u-.68+.12*cos(7.*a-.74*t),.03);
    float2 folha=rodar(q,a+.7*t);
    grao=lente(abs(folha.y)+2.6*folha.x*folha.x,.21)*(.5+.5*linha(folha.x,.025));
  `]};function ef([a,t,e],o){return`
uniform float time;
uniform float2 size;
uniform float tipo;
uniform float fase;
uniform float densidade;
float lente(float x,float w){return 1.-smoothstep(0.,w,abs(x));}
float linha(float x,float w){return 1.-smoothstep(w*.42,w,abs(x));}
float onda(float x){return .5+.5*cos(x);}
float tri(float x){return 1.-4.*abs(fract(x)-.5);}
float hash(float x){return fract(sin(x*74.7+5.5)*415.03);}
float2 rodar(float2 p,float a){return float2(p.x*cos(a)-p.y*sin(a),p.y*cos(a)+p.x*sin(a));}
float estrela(float2 q,float w){
  return lente(q.x,w)*linha(q.y,.048)+lente(q.y,w)*linha(q.x,.048)+.5*lente(length(q),.19);
}
half4 main(float2 coord){
  float2 p=coord/size*2.-1.;
  float r=length(p);
  if(r<.56||r>.995)return half4(0.);
  float t=time+fase;
  float a=atan(p.y,p.x);
  float s=a/6.2831853+.5;
  float u=(r-.62)/.33;
  float pulso=fract(.63*t);
  float trilha=.50;
  float forma=0.;
  float giroBase=${{Ar:-1.55,Água:-.47,Terra:.08,Fogo:.24,Eletricidade:1.16,Trevas:1.45,Luz:-.22,Criação:-.36}[o].toFixed(2)}*t;
  if(tipo<.5){
    float d=(fract(10.*s+.1*t)-.5);
    float painel=max(abs(d)*.87,abs(u-.43)+.40*abs(d));
    forma=linha(painel-.36,.045)*(.44+.56*onda(3.*a-2.*t));
    trilha=.42+.13*cos(10.*a+.63*t);
  }else if(tipo<2.5){
    float dir=tipo<1.5?1.:-1.;
    float h=fract(2.*pulso-2.*s);
    float v=dir*(u-.5)+.5;
    float crista=abs(fract(8.*s)-.5);
    float ponta=v-(.58+.24*h)+.82*crista;
    forma=(linha(ponta,.082)+.62*linha(ponta+.20,.059))*linha(crista,.40)*(.5+.5*sin(3.14159*h));
    trilha=dir*(pulso-.5)*.75+.5;
    giroBase+=dir*.47*t;
  }else if(tipo<3.5){
    float d=abs(fract(12.*s-.11*t)-.5);
    forma=.75*(linha(u-.17,.027)+linha(u-.75,.026))+
       linha(d+abs(u-.46)-.22,.045)+linha(d,.032)*linha(u-.46,.15);
    trilha=.46;giroBase-=.6*t;
  }else if(tipo<4.5){
    float corte=fract(5.*s+.37*t-.25*u);
    forma=linha(u-.13-.75*corte,.085)*smoothstep(.0,.26,corte);
    trilha=.50+.33*sin(5.*a+2.32*t);giroBase+=1.23*t;
  }else{
    float ondaCura=abs(.5-pulso)*.78;
    forma=linha(abs(u-.43)-ondaCura,.055)*(.35+.65*onda(2.*a+2.*t));
    trilha=.44+.26*cos(3.*a-t);giroBase+=.4*sin(1.6*t);
  }
  float setores=densidade;
  float cel=fract(s+giroBase/6.2831853)*setores;
  float semente=hash(floor(cel));
  float vida=fract(t*(.47+.29*semente)+semente*9.);
  float via=trilha+.32*(vida-.5);
  float2 q=float2(fract(cel)-.5,u-via);
  float materia=0.,grao=0.;
  ${e}
  if(tipo>4.5)grao+=.75*estrela(q,.25);
  float brilho=.68*materia+.88*forma+grao*sin(3.14159*vida);
  float alpha=clamp(brilho,0.,.98)*smoothstep(.56,.645,r)*(1.-smoothstep(.925,.995,r));
  float3 rgb=mix(float3(${a}),float3(${t}),smoothstep(.24,1.22,brilho));
  return half4(half3(rgb*alpha),half(alpha));
}`}const rf=`
uniform float time;
uniform float2 size;
uniform float sentido;
half4 main(float2 coord){
  float2 p=coord/size*2.-1.;
  // Três divisas abertas, sem haste, com a ponta no sentido do efeito.
  p.y=p.y*sentido+.09*sin(4.6*time);
  float v=p.y-.65*abs(p.x);
  float faixa=min(abs(v+.68),min(abs(v+.23),abs(v-.22)));
  float d=max(abs(p.x)-.68,faixa-.115);
  float3 cor=sentido>0.?float3(.18,.98,.43):float3(1.,.17,.15);
  float3 tinta=mix(cor,float3(1.,.99,.76),.50*smoothstep(-.1,.7,-p.y));
  float op=1.-smoothstep(.048,.112,d);
  float3 rgb=mix(tinta,float3(.075,.016,.035),smoothstep(-.044,.037,d));
  return half4(half3(rgb*op),half(op));
}`,sf=`
uniform float time;
uniform float2 size;
uniform float cura;
uniform float barreira;
uniform float3 reflexo;
float faixa(float d,float w){return 1.-smoothstep(0.,w,abs(d));}
float cruz(float2 p){
  p=abs(p);
  return max(max(p.x,p.y)-.143,min(p.x,p.y)-.042);
}
half4 main(float2 coord){
  float2 p=coord/size*2.-1.;
  float r=length(p);
  if(r>1.)return half4(0.);
  float a=0.;
  float3 cor=float3(0.);
  if(barreira>.5){
    float t=fract(time*.43);
    float onda=faixa(p.x+.44*p.y+1.55-3.1*t,.29);
    float brilho=.5+.5*cos(time*3.3);
    float2 escala=float2(1.73205,1.);
    float2 q=p*(2.25+.63*r*r);
    float2 h=(fract(q/escala)-.5)*escala;
    float2 j=(fract(q/escala+.5)-.5)*escala;
    float2 cel=abs(dot(h,h)<dot(j,j)?h:j);
    float borda=max(cel.y,dot(cel,float2(.866025,.5)));
    float vidro=faixa(borda-.50,.048)*(.11+.27*r+.35*onda);
    float aro=faixa(r-.925,.062);
    float luz=.24*onda+.32*vidro+.65*aro;
    a=min(.93,vidro+.17*onda+.085*r*r+aro*(.43+.37*brilho));
    cor=mix(reflexo,float3(1.),min(1.,luz))*a;
  }
  if(cura>.5){
    for(int i=0;i<4;i++){
      float n=float(i);
      float f=fract(time*.54+n*.25);
      float lado=(i==0||i==2)?-1.:1.;
      float2 centro=float2(lado*(.48+.13*sin(5.*f+n*2.)),.85-1.56*f);
      float d=cruz((p-centro)/(.83+.24*sin(3.14159*f)));
      float tinta=1.-smoothstep(-.008,.012,d);
      float alfa=(1.-smoothstep(.014,.04,d))*smoothstep(0.,.14,f)*(1.-smoothstep(.73,1.,f));
      float3 verde=mix(float3(.014,.14,.07),float3(.2,1.,.38),tinta);
      cor=mix(cor,verde,alfa);
      a=mix(a,1.,alfa);
    }
  }
  return half4(half3(cor),half(a)) * half(1.-smoothstep(.965,1.,r));
}`,nf={seta:rf,interior:sf,...Object.fromEntries(Object.entries(tf).map(([a,t])=>[a,ef(t,a)]))};function on(a,t,e,o,s){const n=(i,f,l,u,c,p,d)=>a.push({tipo:"aura",tok:t.id,id:t.id+":mod:"+i,x:o.cx+f-u/2,y:o.cy+l-u/2,w:u,sksl:c,uni:p,z:d}),r=o.r;if(s.efxv!==!1&&e.elementais.forEach(({id:i,el:f,k:l},u)=>{n(i+":"+f,0,0,r*(3.12+.17*(u%3)),f,[{name:"tipo",value:of[l]},{name:"fase",value:u*1.31},{name:"densidade",value:s.qual==="desempenho"?8:14}],.58)}),s.efxv!==!1&&(e.curaVisual||e.barreiraVisual)){const[i,f,l]=ir(Xa(e.barreiraVisual||"Neutro")[1]);n("superficie",0,0,2*r,"interior",[{name:"cura",value:Number(e.curaVisual)},{name:"barreira",value:+!!e.barreiraVisual},{name:"reflexo",value:{x:i,y:f,z:l}}],.85)}e.positivo&&n("sobe",-.55*r,-.46*r,.45*r,"seta",[{name:"sentido",value:1}],8),e.negativo&&n("desce",.55*r,-.46*r,.45*r,"seta",[{name:"sentido",value:-1}],8)}const Yt=ka+`
half4 tinta(float3 pigmento,float dens,float luz){
  float a=sat(dens+luz);
  float3 c=pigmento*dens+mix(pigmento,float3(1.),.81)*luz;
  return half4(half3(clamp(c,0.,a)),half(a));
}
float gota(float2 q,float tam){
  q/=tam;
  q.x*=1.35;
  return 1.-smoothstep(.81,1.,length(q)+max(-q.y,0.)*abs(q.x)*1.6);
}
float cristal(float2 p,float l,float w){
  float a=abs(p.x)/l+abs(p.y)/w;
  return (1.-smoothstep(.88,1.,a))*(.42+.33*step(0.,p.y)+.25*step(0.,p.x));
}
`,lf=Yt+`
uniform float prog;
uniform float budget;
uniform float lado;
uniform float escala;
uniform float2 eixo;
uniform float acerto;
half4 main(float2 coord){
  float t=prog;
  float2 p=(coord-.5*lado)/escala;
  float2 z=float2(dot(p,eixo),dot(p,float2(-eixo.y,eixo.x)));
  float h=0.,c=0.;
`,wo="float3(.91,.019,.106)",Nt="float3(.10,.71,.97)",oo=(a,t,e)=>[a,lf+e+"return tinta("+t+",h,c);}"],ff={"Absorção Sanguínea":oo(1480,wo,`
  float f=sino(fase(t,0.,.76)),costura=fase(t,.66,1.);
  if(t<.76){
    for(int i=0;i<3;i++){
      float j=float(i)-1.;
      float y=z.y-j*.28*f-.16*sin(z.x*4.+j+t*15.)*f;
      float r=rastro(z.x,.19,.5+1.53*f);
      h+=f*(brilho(y,.098)*r+gota(float2(z.x-.1,y),.13));
      c+=f*brilho(y,.023)*r;
    }
  }
  if(costura>0.){
    float2 q=float2(p.x+.29,p.y+.25*p.x);
    float a=1.-costura;
    float linha=brilho(abs(q.x)-.18*a,.058)*fio(q.y,.96);
    float pontos=fio(sin(q.y*18.),.4)*fio(q.x,.34)*fio(q.y,.85);
    h+=sino(costura)*(linha+pontos);c+=sino(costura)*pontos;
  }
 `),"Bênção de Aqua":oo(1640,Nt,`
  float v=fase(t,.37,.92);
  for(int i=0;i<6;i++){
    float j=float(i),u=fase(t,.027*j,.56+.032*j);
    float a=j*2.4+u*.87;
    float2 q=p-float2(cos(a),sin(a))*(1.64-1.38*sai(u));
    h+=gota(q,.142)*sino(u);
    c+=gota(q+.034,.068)*sino(u);
  }
  float y=p.y+1.1-2.2*v+.16*sin(p.x*4.+t*10.);
  h+=brilho(y,.23)*fio(p.x,1.05)*sino(v);
  c+=brilho(y,.045)*fio(p.x,.97)*sino(v);
  c+=onda(p,.85*(1.-fase(t,.64,1.)),.051)*sino(fase(t,.64,1.));
 `),"Cacos de Gelo":oo(1390,Nt,`
  float u=fase(t,.22,.64),f=smoothstep(.0,.23,t)*(1.-smoothstep(.61,.73,t));
  for(int i=0;i<5;i++){
    float j=float(i)-2.;
    float2 q=z-float2(-.135*abs(j),j*.41*(1.-u)*(.55+.75*sino(u)));
    q.y+=j*.17*q.x;
    float g=cristal(q,.47,.118);
    h+=f*(g+.37*brilho(q.y,.068)*rastro(q.x,0.,1.22)*sino(u));
    c+=f*(g*g+.4*fio(q.y,.018)*fio(q.x,.42));
  }
  if(acerto>.5&&t>.62){
    float v=fase(t,.62,1.);
    float2 r=p;
    for(int i=0;i<6;i++){
      float2 q=r-float2(.67*sai(v),0.);
      h+=sino(v)*(gota(q,.29)*(1.-v)+cristal(q,.32,.14)*v);
      c+=sino(v)*smoothstep(.28,.55,v)*cristal(q,.39,.09);
      r=float2(.5*r.x-.866*r.y,.866*r.x+.5*r.y);
    }
  }
 `),"Deteriorar Ferimento":oo(1300,wo,`
  if(acerto<.5)return tinta(float3(.91,.019,.106),gota(p-float2(.448,-.746),.19)*sino(t),0.);
  float u=fase(t,0.,.61),v=fase(t,.52,1.);
  float a=-1.03+6.283*u*u;
  float2 q=p-float2(cos(a),sin(a))*.87;
  h+=gota(q,.185)*(1.-v);
  c+=gota(q+.045,.062)*(1.-v);
  if(v>0.){
    float2 r=p;
    for(int i=0;i<8;i++){
      float x=(.94-r.x)/(.1+.82*sai(v));
      float esp=smoothstep(0.,.1,x)*(1.-smoothstep(.9,1.,x))*fio(r.y,.017+.198*(1.-sat(x)));
      h+=esp*sino(v);c+=esp*fio(r.y,.051)*sino(v);
      r=.707107*float2(r.x-r.y,r.x+r.y);
    }
    h+=onda(p,.92,.046)*sino(v);
  }
 `),"Flecha de Sangue":oo(1210,wo,`
  float f=smoothstep(0.,.29,t)*(1.-smoothstep(.63,.73,t));
  float u=fase(t,.61,1.);
  for(int i=0;i<5;i++){
    float a=float(i)*2.4;
    float2 q=z-float2(cos(a),sin(a))*(.86*(1.-sai(fase(t,0.,.33)))+sai(u));
    h+=gota(q,.144)*(sino(fase(t,0.,.33))+sino(u));
  }
  float y=abs(z.y);
  float ponta=fio(z.x+y*1.42-.62,.19)*fio(y,.45);
  float penas=fio(z.x+.68+y*.84,.092)*fio(y,.23);
  h+=f*penas;
  h+=f*(ponta+brilho(y,.082)*rastro(z.x,.28,1.4));
  c+=f*(.53*ponta+brilho(y,.023)*rastro(z.x,.41,1.07));
 `),"Flecha Gélida":oo(1440,Nt,`
  float f=smoothstep(0.,.22,t)*(1.-smoothstep(.58,.67,t));
  float x=z.x+.64*(1.-fase(t,0.,.24));
  h+=f*(brilho(z.y,.085)*rastro(x,.31,2.)+cristal(float2(x-.24,z.y),.39,.153));
  c+=f*(fio(z.y,.031)*rastro(x,.49,1.74)+cristal(float2(x-.34,z.y),.28,.064));
  if(acerto>.5&&t>.59){
    float u=fase(t,.59,1.);
    float r=max(abs(p.x),abs(p.y));
    h+=particulas(p,u,budget)+.43*sino(u)*fio(r,3.);
    float frente=2.76*sai(u);
    float2 floco=p-2.*clamp(floor(.5*p+.5),-1.,1.);
    float2 g=abs(floco);
    float pontas=min(g.x,abs(.5*g.x-.866*g.y));
    float janela=sino(fase(u,.18,1.))*fio(length(g),.67);
    c+=janela*fio(pontas,.068)+.31*sino(u)*brilho(r-frente,.058);
    h+=janela*.67*brilho(pontas,.13)+.68*sino(u)*brilho(r-frente,.18);
  }
 `),"Sede Carmesim":oo(1290,wo,`
  float u=t<.51?fase(t,0.,.51):fase(t,.51,1.);
  float r=t<.51?.73:.82*(1.-u*u);
  float2 q=p*float2(1.,1.25);
  float m=sino(u);
  float lua=(1.-smoothstep(r,r+.07,length(q)))*
    smoothstep(.91*r,r+.04,length(q-float2(.36*m,.08*m)));
  h+=m*(1.75*lua+onda(q,r,.085)*(.48-.43*p.x));
  c+=m*(.39*lua+brilho(length(p),.26)*sino(fase(u,.28,.84)));
 `)},pr={"Chão Escorregadio":`
  float r=max(abs(p.x),abs(p.y));
  float x=p.x+.47*p.y;
  float veio=abs(abs(p.x+.055*sin(p.y*11.))-.64*abs(p.y));
  float faixa=fract(.5*x-.24*tempo)*2.-1.;
  h+=mascara*(.19+.14*fio(veio,.026)+.17*fio(faixa,.26));
  c+=mascara*(.27*fio(faixa,.052)+.4*brilho(1.-r,.021));
  c+=frente*brilho(r-progresso,.042);
 `,"Estouro Gélido":`
  float r=max(abs(p.x),abs(p.y));
  float j=floor(5.*p.x);
  float2 q=float2(fract(5.*p.x)-.5,p.y);
  float a=.22+.54*fract(abs(j*3.531));
  float y=q.y+.69*a+.26*sin(j*18.)-.67*(1.-progresso);
  float faceta=1.-smoothstep(.79,1.,abs(q.x)*2.6+abs(y-.55)/a);
  float reflexo=.5+.5*cos(tempo*2.+j*7.);
  float cubo=brilho(r-.97,.022)+.59*brilho(max(abs(p.x),abs(p.y+.18))-.74,.022);
  h+=mascara*(.14+.37*cubo+faceta*.41);
  c+=mascara*(.35*cubo+faceta*reflexo*.48*step(.0,q.x));
  c+=frente*brilho(length(p),.31);
 `,"Nuvem de Neblina":`
  float r=length(p);
  float2 q=p+float2(.08*sin(tempo+p.y*6.),.09*cos(.84*tempo+p.x*5.));
  float vol=.58+.13*sin(5.*q.x+tempo)+.16*cos(6.*q.y-tempo*.62);
  float celulas=sin(q.x*9.+tempo*.49)*cos(q.y*8.-tempo*.78);
  float nevoa=(1.-smoothstep(.57+.09*celulas,1.,r))*(.25+vol*.45+.084*celulas);
  float faixa=length(q-float2(.19*cos(tempo),.24*sin(.72*tempo)));
  c+=mascara*brilho(faixa-.51,.13)*.18;
  h+=mascara*nevoa*.52;
  c+=mascara*nevoa*.75;
  c+=frente*.45*brilho(length(q)-progresso*.8,.11);
 `,"Névoa Congelante":`
  float2 v=(coord-origem)/unidade;
  float2 casa=floor(v+fract(origem/unidade))+.5-fract(origem/unidade);
  float2 passos=floor(abs(casa)+.75);
  if(dot(casa,eixo)<length(casa)*.707105||max(passos.x,passos.y)+floor(min(passos.x,passos.y)*.5)>alc)return half4(0.);
  float x=dot(v,eixo)/alc;
  float y=dot(v,float2(-eixo.y,eixo.x))/alc;
  if(x<=0.||abs(y)>x+.02)return half4(0.);
  float fiapos=.14*sin(29.*y-2.*tempo+6.*x)+.11*sin(x*13.+tempo*2.+y*9.);
  float faixa=x+.067*sin(11.*y+2.*tempo)+.23*fiapos;
  float borda=1.-smoothstep(.71,1.06,abs(y)/(x+.02));
  float onda1=brilho(faixa-progresso,.12);
  float onda2=brilho(faixa-.71*progresso,.08);
  h+=borda*(.32*mascara+.56*onda1+.37*onda2)*(1.+fiapos);
  c+=borda*(.22+.17*sin(faixa*18.-tempo*3.))*mascara;
 `},_o=a=>Object.hasOwn(pr,a),cf=`
uniform float lado;
uniform float unidade;
uniform float alc;
uniform float2 origem;
uniform float2 eixo;
`;function Qr(a,t){const o=a==="Névoa Congelante"?"length(coord-origem)/(alc*unidade)":a==="Nuvem de Neblina"?"length(p)":"max(abs(p.x),abs(p.y))";return Yt+cf+(t?"uniform float time;":"uniform float prog;uniform float budget;uniform float saindo;")+`
half4 main(float2 coord){
  float2 p=2.*coord/lado-1.;
  float h=0.,c=0.;
  float dist=${o};
  ${t?"float tempo=time; float progresso=1.; float frente=0.; float op=1.;":`
    float tempo=prog*2.9;
    float progresso=saindo>.5?1.-prog:sai(fase(prog,0.,.87));
    float frente=sino(prog);
    float op=saindo>.5?1.-prog:smoothstep(0.,.14,prog)*(1.-smoothstep(.66,1.,prog));`}
  float mascara=1.-smoothstep(progresso-.12,progresso+.03,dist);
  ${pr[a]}
  return tinta(float3(.17,.68,.96),h*op,c*op);
}`}const Ht={...ff},ft={};for(const a in pr)Ht[a]=[a==="Estouro Gélido"?1160:1450,Qr(a,!1)],ft[a]=Qr(a,!0);ft["Deteriorar Ferimento"]=Yt+`
uniform float2 size;
uniform float time;
half4 main(float2 coord){
  float2 q=(coord/size-.5)*2.;
  float pulso=.93+.07*sin(time*4.);
  return tinta(${wo},gota(q,.91*pulso),gota(q+.19,.27));
}`;const tn=a=>Yt+`
uniform float time;
uniform float2 size;
half4 main(float2 coord){
  float2 p=coord/size-.5;
  float a=time*1.3;
  float2 q=p-float2(cos(a),sin(a))*.39;
  return tinta(${a},gota(q,.067),gota(q+.01,.031));
}`;ft.sangue=tn(wo);ft.geada=tn(Nt);function en(a,t,e,o){const s=t.map(p=>p[0]),n=t.map(p=>p[1]),r=Math.min(...s),i=Math.min(...n),f=Math.max(Math.max(...s)+1-r,Math.max(...n)+1-i)*o,l=(e.ang||0)*Math.PI/180,[u,c]=e.o||[r,i];return{position:{x:r*o,y:i*o},lado:f,uni:{lado:f,unidade:o,alc:e.R,origem:{x:(u-r)*o,y:(c-i)*o},eixo:{x:Math.cos(l),y:Math.sin(l)}}}}const xt=(a,t,e)=>Math.min(1,Math.max(0,(a-t)/(e-t)));function uf(a,t,e,o,s,n,r){if(_o(a.n)){if(!s.length)return;const v=en(a,s,n,o);return v.uni.saindo=a.encerrarAgua?1:0,v}let i=t,f=e,l;const u=Math.max(o*.22,e.r||.5*o),c=a.n==="Flecha Gélida"&&a.acerto?(Math.max(1,Math.round(2*u/o))+2)*o/6:u;let p=c*1.86;switch(a.n){case"Absorção Sanguínea":i=e,f=t,l=v=>pf(xt(v,.12,.66)),p=Math.max(p,c*2.18);break;case"Cacos de Gelo":l=v=>xt(v,.22,.64)**1.65;break;case"Flecha de Sangue":if(a.ferido&&!r)return;i=r||e,i.id===e.id&&(i={x:e.x,y:e.y-c*.15}),l=v=>xt(v,.32,.63)**2;break;case"Flecha Gélida":l=v=>xt(v,.23,.61)**2,p=c*(a.acerto?3:2.16);break;case"Sede Carmesim":i=e,f=t,l=v=>v<.51?0:1;break;default:i=e}const d=f.x-i.x,h=f.y-i.y,m=Math.hypot(d,h),x=m?{x:d/m,y:h/m}:{x:1,y:0},y=v=>({x:i.x+d*v-p,y:i.y+h*v-p}),q=p*2;return{position:y(0),lado:q,uni:{lado:q,escala:c,eixo:x,acerto:a.acerto||a.espinhos?1:0},mover:l&&m?(v,w)=>{v.position=y(l(w))}:void 0}}function pf(a){return 1-(1-a)**3}const Ge=a=>Object.entries(a).map(([t,e])=>({name:t,value:e}));function mf(a,t,e,o,s,n,r){if(_o(e.n)){if(!n.length)return;const{position:u,lado:c,uni:p}=en(e,n,r,s);a.push({...u,id:t+":agua",tipo:"aura",sksl:e.n,uni:Ge(p),w:c,z:.2,camada:"DRAWING"});return}if(!o)return;const i=o.r||s/2,f=e.n==="Deteriorar Ferimento",l=f?.46*i:2.55*i;a.push({id:t+":agua",tok:o.id,tipo:"aura",w:l,z:4,uni:[],sksl:f?e.n:/Sang|Carmesim/.test(e.n)?"sangue":"geada",x:o.x-l/2+(f?.448*i:0),y:o.y-l/2-(f?.746*i:0)})}function df(){let a=new Map;return function(e){const o=new Map,s=[],n=[];let r;for(const i of e)for(const f of i.metadata?.[V]?.efx||[]){if(!f.id||!_o(f.n)&&f.n!=="Deteriorar Ferimento")continue;const l=i.id+":"+f.id,u=a.get(l),c={e:f,id:i.id};if(o.set(l,c),_o(f.n))continue;r??(r=new Map(e.map(q=>[q.id,q])));const p=r.get(f.alvos?.[0]),d=p?.metadata?.[V];if(!d)continue;const h=Number(d.pv),m=Number(d.pvt||0),x=Number(d.pvm);if(Object.assign(c,{alvo:p.id,pv:h,pvt:m,pvm:x}),!u||u.alvo!==p.id)continue;const y=x<u.pvm&&h===x&&u.pv>x;c.usada=u.usada,!u.usada&&(h<u.pv&&!y||m<u.pvt)&&(c.usada=!0,s.push({t:i,e:f,alvo:p}))}for(const[i,f]of a)if(_o(f.e.n)&&!o.has(i)){const l=e.find(u=>u.id===f.id);l?.metadata?.[V]&&n.push({t:l,e:f.e})}return a=o,{disparos:s,fins:n}}}const Vt="Espírito da Sorte",Dt="Fado",et="Equinócio",rn="Equinócio lunar",hf=ka+`
float2 roda(float2 p,float a){
  float c=cos(a),s=sin(a);
  return float2(c*p.x-s*p.y,s*p.x+c*p.y);
}
float estrela(float2 p,float raio){
  float2 q=abs(p)/raio;
  return 1.-smoothstep(.84,1.,q.x+q.y+12.*q.x*q.y);
}
half4 aurora(float halo,float centro,float op,float noite){
  float3 cor=mix(float3(1.,.54,.08),float3(.35,.44,1.),noite);
  float3 ouro=mix(float3(1.,.94,.63),float3(.71,1.,1.),noite);
  float3 c=clamp(halo*cor+centro*ouro,0.,1.)*sat(op);
  return half4(half3(c),half(max(c.x,max(c.y,c.z))));
}
`,xf={[Vt]:`
    // Da semente ao espírito alado. A figura pousa na altura do ombro.
    p.y+=.36*sino(abrir)+.043*sin(h*3.8);
    float2 q=float2(abs(p.x),p.y);
    float asas=abrir*(.81+.17*cos(13.*h));
    float2 v=roda(q-float2(.035,.035),.48+.31*sin(13.*h));
    float pena=length((v-float2(1.,-.05)*.28*asas)*float2(1.,2.8))-.27*asas;
    float cauda=length((q-float2(.18*asas,.1))*float2(1.,2.25))-.176*asas;
    float cabeca=length(p+float2(0.,.163))-.104*abrir;
    float tunica=abs(p.x)-.057-.26*p.y;
    float corpo=fio(tunica,.08)*fio(p.y-.068,.29);
    float arco=length((p+float2(0.,.343))*float2(1.,3.22))-.151;
    halo=abrir*(.57*brilho(pena,.033)+.51*brilho(cauda,.028)+.34*corpo);
    halo+=.62*brilho(length(p),.24);
    nucleo=1.52*brilho(length(p),.08)*(1.-abrir)+abrir*(.81*brilho(arco,.029)
      +.75*(1.-smoothstep(-.044,.03,cabeca))+.76*corpo+.38*fio(pena,.2));
    nucleo+=estrela(p-float2(.42*sin(2.*h),.31*cos(2.*h)),.087)*abrir;
  `,[Dt]:`
    // Um trevo de quatro folhas, recortado por nervuras de luz.
    float2 q=abs(roda(p,.098*sin(h*1.9)));
    float2 v=float2(max(q.x,q.y),min(q.x,q.y));
    float2 b=roda(v-float2(.45*abrir,.113*abrir),-.38);
    float petala=length(b*float2(.83,1.22))-.208*abrir;
    float veia=abs(v.y-.29*(v.x-.17*abrir));
    halo=brilho(petala,.067)+.17*fio(petala,.27)+.27*brilho(r,.26);
    nucleo=brilho(petala,.017)+.84*brilho(veia,.017)*fio(r-.43*abrir,.236*abrir+.01);
    nucleo+=estrela(p,.28)+.72*brilho(r-.79*abrir,.012)*fio(v.y,.12);
  `,[et]:`
    float a=atan(p.y,p.x+.00001)+.16*h;
    float ponta=abs(fract(1.9098593*a)-.5);
    float coroa=r-.41*abrir;
    float raios=fio(ponta,.19)*fio(coroa-.112,.29);
    halo=.92*brilho(coroa,.075)+.62*raios+.39*brilho(r,.37);
    nucleo=1.28*brilho(coroa,.024)+.84*brilho(coroa+.079,.012);
    nucleo+=fio(ponta,.03)*fio(coroa-.214,.28)+.9*estrela(roda(p,h*.42),.32);
    nucleo+=.83*brilho(r-.72*abrir,.016)*fio(ponta-.5,.12);
  `,[rn]:`
    noite=1.;
    float2 q=roda(p,.39+1.9*(1.-abrir)+.11*sin(h*2.1));
    float d=r-.493*abrir;
    float sombra=length(q-float2(.245,-.11)*abrir)-.465*abrir;
    float lua=max(d,-sombra);
    halo=.68*brilho(lua,.067)+.33*brilho(r-.59*abrir,.016);
    nucleo=.85*brilho(lua,.019)+.62*(1.-smoothstep(-.09,.006,lua));
    nucleo+=estrela(q-float2(.22,-.206)*abrir,.153)*pulso;
    float2 satelite=roda(q,h*.64);
    nucleo+=estrela(abs(satelite)-float2(.52,.39)*abrir,.092);
  `,fioSorte:`
    // Uma fita horizontal e uma vertical, sem pintar o interior da área.
    float2 q=abs(p);
    float longo=max(q.x,q.y),lateral=min(q.x,q.y);
    float frente=smoothstep(longo,longo+.09,1.09*abrir);
    float linha=lateral-.009-.022*sin(9.*longo-3.*h);
    halo=.37*brilho(linha,.023)*frente;
    nucleo=(.42*brilho(linha,.004)+.83*estrela(float2(fract(3.*longo-.44*h)-.5,lateral),.061))*frente;
  `,sorteAlvo:`
    float2 q=roda(p,.21*sin(2.*h));
    halo=brilho(r,.29)+.34*brilho(r-.43,.04);
    nucleo=1.21*estrela(q,.79)*pulso+.51*estrela(roda(q,.7854),.46);
  `,luaAlvo:`
    noite=1.;
    float d=max(r-.49,.476-length(p-float2(.264,-.12)));
    halo=brilho(d,.106);
    nucleo=.92*fio(d,.134)+estrela(p-float2(.29,-.17),.24)*pulso;
  `},sn={},Ro={},nn={};for(const[a,t]of Object.entries(xf)){let e=function(o){return hf+(o?`uniform float time;
uniform float2 size;`:`uniform float prog;
uniform float budget;
uniform float fim;
uniform float2 dimensao;`)+`
half4 main(float2 coord){
  float2 p=(coord/${o?"size":"dimensao"}-.5)*2.;
  ${a==="fioSorte"?`float2 tam=${o?"size":"dimensao"};p*=tam/max(tam.x,tam.y);`:""}
  float r=length(p);
  ${o?"float abrir=1.,op=.87,h=time;":`
    float faseLuz=fim>.5?1.-prog:prog;
    float abrir=smoothstep(0.,.89,faseLuz),op=smoothstep(0.,.32,faseLuz);
    float h=fim>.5?prog:prog-1.;`}
  float halo=0.,nucleo=0.,noite=0.,pulso=.84+.16*cos(3.1*h);
  ${t}
  ${a==="fioSorte"?"op*=1.-smoothstep(.035,.053,min(abs(p.x),abs(p.y)));":"op*=1.-smoothstep(.81,1.,r);"}
  return aurora(halo,nucleo,op*pulso,noite);
}`};sn[a]=e(!0),nn[a]=e(!1)}for(const a of[Dt,et,Vt])Ro[a]=a===Dt?1480:a===et?1540:1190;function ln(a,{de:t,destinos:e,area:o},s){const n=e[0];if(!n)return[];function r(f,l,u,c=u){return{nome:f,tok:l.id,lado:u,altura:c,position:{x:l.x-u/2,y:l.y-c/2}}}if(a.n===Vt){const f=n.r||s/2;return[r(Vt,{...n,x:n.x+.78*f,y:n.y-.85*f},1.64*f)]}if(!o)return[];if(a.n===et)return[r(a.fase==="Noite"?rn:et,n,Math.min(2.92,2*o.R)*s)];const i=(o.blk.n+2*o.R)*s;return[r(Dt,t,2.49*s),r("fioSorte",t,i,.106*i),r("fioSorte",t,.106*i,i)]}function bf(a,t,e){const o=!!a.encerrarLuz;return ln(a,t,e).map(s=>({...s,ms:o?730:Ro[a.n],shader:nn[s.nome],uni:{fim:Number(o),dimensao:{x:s.lado,y:s.altura}}}))}function gf(a,t,e,o,s,n,r){function i(l,u){a.push({id:t+":luz:"+l,tok:u.tok,tipo:"aura",sksl:u.nome,w:u.lado,h:u.altura,...u.position,uni:[],z:1,camada:u.camada||(o.area?"DRAWING":"ATTACHMENT")})}if(r||ln(e,o,s).forEach((l,u)=>i(u,l)),!o.area||!e.alvos?.length)return;const f=new Set(o.cel.map(l=>l.join(",")));for(const l of new Set(e.alvos.slice(0,3))){const u=n.get(l);if(!u||!Ee(f,ta(u,s)))continue;const{cx:c,cy:p,r:d}=na(u,s),h=s*.52;i(l,{nome:e.fase==="Noite"?"luaAlvo":"sorteAlvo",tok:l,lado:h,altura:h,camada:"ATTACHMENT",position:{x:c+.68*d-h/2,y:p-.72*d-h/2}})}}const fn=ka+`
float2 gira(float2 p,float a){
  float c=cos(a),s=sin(a);
  return float2(p.x*c-p.y*s,p.x*s+p.y*c);
}
float haste(float2 p,float2 a,float2 b){
  float2 v=b-a;
  return length(p-a-v*sat(dot(p-a,v)/max(dot(v,v),.00001)));
}
float glifos(float2 p,float r,float a,float n){
  float y=length(p)-r;
  // Tanto o losango como o filete já têm cobertura zero fora da faixa.
  if(abs(y)>.079)return 0.;
  float x=fract(atan(p.y,p.x+.00001)*.15915494*n+a)-.5;
  return fio(abs(x)*.23+abs(y)-.05,.015)+fio(x,.04)*fio(y,.078);
}
half4 obsidiana(float tinta,float luzV,float ouro,float op){
  float l=max(luzV,0.),g=max(ouro,0.);
  float a=sat(max(tinta,max(l,g)));
  float3 c=float3(.052,.019,.103)*a+float3(.54,.19,.94)*l+
    float3(.46,.63,.32)*smoothstep(.7,1.6,l)+float3(1.,.67,.23)*g+
    float3(.13,.32,.56)*max(0.,g-.8);
  return half4(half3(min(c,float3(a))*sat(op)),half(a*sat(op)));
}
`,cn=`
uniform float2 eixo;
uniform float par;
uniform float escala;
`,Fa=(a,t="")=>fn+cn+t+`
uniform float lado;
uniform float prog;
uniform float budget;
uniform float fim;
half4 main(float2 coord){
  float2 p=(coord/lado-.5)*escala;
  float t=prog,r=length(p),a=atan(p.y,p.x+.00001);
  float tinta=0.,luzV=0.,ouro=0.,op=smoothstep(0.,.07,t)*(1.-smoothstep(.84,1.,t));
  ${a}
  return obsidiana(tinta,luzV,ouro,op);
}`,un={"Aprimorar Carisma":`
    float2 q=float2(abs(p.x),p.y+.24*f);
    float dobra=q.x-.36*f-.24*q.y-.052*sin(7.*q.y-2.*h);
    float voz=fract(.55*h);
    tinta=.84*fio(dobra,.21)*fio(q.y-.24,.52);
    luzV=(brilho(dobra,.021)+.64*brilho(dobra-.11,.017))*fio(q.y-.24,.51);
    ouro=onda(q,.29+.49*voz,.021)*sino(voz)*smoothstep(.22,.45,-q.y);
  `,"Aprimorar Constituição":`
    float pulso=pow(.5+.5*cos(5.*h),4.);
    float veia=abs(fract(a*1.27324+.09*sin(15.*r-h))-.5);
    float d=min(veia,abs(veia-.68*max(0.,r-.42)));
    float raiz=.34+.39*f+.05*pulso;
    tinta=.7*fio(d,.19)*fio(r-.5,.28);
    luzV=(.6+pulso)*fio(d,.057)*smoothstep(.26,.44,r)*(1.-smoothstep(raiz-.11,raiz,r));
    ouro=brilho(r-.49-.046*pulso,.018)*(.38+pulso);
  `,"Aprimorar Destreza":`
    float2 q=gira(p,.46);
    float atraso=(.16+.064*sin(4.*h))*f;
    float b=length(q+float2(atraso,0.))-.492;
    float c=length(q+float2(2.*atraso,0.))-.475;
    tinta=.55*fio(b,.082)+.35*fio(c,.08);
    luzV=(brilho(b,.024)+.6*brilho(c,.019))*smoothstep(.05,.55,-q.x);
    ouro=fio(abs(q.y)-.46,.018)*fio(q.x+.38-.21*sin(h*4.),.45);
  `,"Aprimorar Força":`
    float2 q=float2(abs(p.x),p.y);
    float b=q.x-.39-f*(.15-.53*q.y*q.y+.035*cos(3.*h));
    float torcao=.079*sin(15.*q.y-3.*h);
    tinta=fio(b,.17)*fio(q.y,.55);
    luzV=(brilho(b-torcao,.027)+brilho(b+torcao,.022))*fio(q.y,.55);
    ouro=brilho(b,.018)*fio(q.y-.27*sin(h*3.),.21);
  `,"Aprimorar Inteligência":`
    float2 q=float2(abs(p.x),p.y);
    float2 b=float2(.23,-.72),c=float2(.46,-.39),e=float2(0.,-.44);
    float malha=min(min(haste(q,e,b),haste(q,b,c)),min(haste(q,e,c),haste(q,b,float2(0.,-.61))));
    float nos=min(length(q-b),min(length(q-c),length(q-e)));
    tinta=fio(malha,.065);
    luzV=(brilho(malha,.015)+brilho(nos,.05))*(.82+.39*sin(h*4.-q.x*12.));
    ouro=1.7*fio(nos,.039);
    op*=1.-smoothstep(.56*f,.56*f+.08,q.x);
  `,"Aprimorar Sabedoria":`
    float2 q=p+float2(0.,.55);
    float olho=abs(q.y)-f*max(0.,.178-.98*q.x*q.x);
    float iris=length(q-float2(.19*sin(h*1.61),0.));
    tinta=(1.-smoothstep(-.01,.01,olho))*fio(q.x,.49);
    luzV=brilho(olho,.028)*fio(q.x,.45)+.54*brilho(olho-.086,.019)*fio(q.x,.39);
    ouro=(brilho(iris-.09,.023)+.56*fio(iris,.054))*tinta;
  `,"Confundir Mente":`
    float2 desvio=f*float2(.18+.091*sin(2.9*h),.102*cos(h*4.));
    float u=length(p-desvio)-.48,v=length(p+desvio)-.48;
    tinta=.34*(fio(u,.13)+fio(v,.13));
    luzV=brilho(u,.037)+.79*brilho(v,.029);
    ouro=.85*fio(v,.014)*fio(p.y-.35*sin(h*3.),.18);
  `,"Ataque Guiado":`
    float2 q=float2(dot(p,eixo),dot(p,float2(-eixo.y,eixo.x)));
    float d=length(q*float2(2.8,1.))-.42*f;
    tinta=.94*(1.-smoothstep(-.04,.03,d));
    luzV=1.44*brilho(d,.037)+.7*brilho(d-.09,.02);
    ouro=brilho(abs(q.y)+.61*abs(q.x-.36)-.126,.024)*fio(q.x-.42,.16)+brilho(d,.03)*fio(q.y-.38*sin(h*4.),.13);
  `,"Explosão Distorcida":`
    float dobra=.051*sin(5.*h+floor(8.*p.y))+.12*surto;
    float2 q=float2(p.x+dobra,p.y);
    float d=length(q)-(.46+.35*f+.14*surto);
    tinta=.53*fio(d,.16);
    luzV=brilho(d,.027)+.55*brilho(d+.13,.016)+.58*fio(fract(8.*p.y)-.5,.054)*fio(d,.19);
    ouro=brilho(d,.014)*smoothstep(.26,.88,sin(7.*a+3.*h));
  `,Portal:`
    float2 q=p*float2(1.57,1.);
    float d=length(q)-.64*f;
    float ang=atan(q.y,q.x+.00001)*(1.-2.*par);
    tinta=.94*(1.-smoothstep(-.05,.04,d));
    luzV=1.48*brilho(d,.033)+.72*brilho(d+.08,.022)+tinta*.29*(1.+sin(3.*ang+19.*d-4.*h));
    ouro=glifos(q,.74*f,(1.-2.*par)*h*.55,12.)+brilho(d,.023)*(.6+.54*cos(3.*h));
  `};for(const a of["I","II"])un["Transmutação Bestial "+a]=`
    float2 q=float2(abs(p.x),p.y);
    float garra=fract(10.*q.x)-.5;
    float d=q.y-.43-.22*f+.21*abs(garra)+.32*q.x;
    float unha=fio(q.x-.398,.159)*fio(q.y-.4,.26);
    float presa=abs(q.x-.23)+.31*(q.y+.47)-.072*f;
    float boca=fio(q.y+.4,.24);
    tinta=fio(r-.49,.105)+unha*step(d,0.)+boca*step(presa,0.);
    luzV=.88*brilho(r-.54,.026)+unha*brilho(d,.03);
    ouro=boca*brilho(presa,.021)+unha*brilho(d,.021);
    ${a==="II"?`
      float maxilar=q.y+.65-.41*q.x+.078*f*cos(h*3.);
      tinta+=fio(maxilar,.1)*fio(q.x,.54);
      luzV+=brilho(maxilar,.027)*fio(q.x,.54)+brilho(length(p-float2(.14*sin(h*4.),.17))-.55,.02);
      ouro+=brilho(abs(q.y-.65)-.042,.015)*fio(q.x,.56);
    `:""}
  `;const ja={},ct={};for(const[a,t]of Object.entries(un))ja[a]=[1020,Fa(`
    float f=smoothstep(0.,.8,fim>.5?1.-t:t);
    float h=fim>.5?t:t-1.;
    float surto=sino(fase(t,.31,.82))*(1.-fim);
    op=f;
    ${t}
  `)],ct[a]=fn+cn+`
    uniform float time;
    uniform float2 size;
    half4 main(float2 coord){
      float2 p=(coord/size-.5)*escala;
      float r=length(p),a=atan(p.y,p.x+.00001);
      float f=1.,surto=0.,h=time,tinta=0.,luzV=0.,ouro=0.,op=.84;
      ${t}
      return obsidiana(tinta,luzV,ouro,op);
    }`;for(const a of["I","II"]){const t=a==="II";ja["Palma de Thenebris "+a]=[t?2090:1460,Fa(`
    float abre=sai(fase(t,0.,.24))*(1.-smoothstep(.75,.98,t));
    float queda=fase(t,${t?".37":".19"},.57);
    float bate=queda*queda;
    float recolhe=smoothstep(.69,.94,t);
    float mostra=smoothstep(.1,.32,t)*(1.-recolhe);
    float leque=${t?"smoothstep(.19,.42,t)":"0."};
    float2 q=(p+float2(0.,.395*(1.-bate)+.31*recolhe))/(.53+.42*bate-.26*recolhe);
    q=gira(q,${t?"recolhe*3.3":"0."});
    float palma=length((q-float2(0.,.11))*float2(1.,1.18))-.38;
    palma=min(palma,haste(q,float2(0.,.16),float2(0.,.54))-.205);
    palma=min(palma,haste(q,float2(-.25,.17),float2(-.6-.12*leque,-.22))-.094);
    // A largura é comum aos quatro dedos. Projetar nas falanges em
    // paralelo e tirar uma única raiz para a menor distância.
    float4 j=float4(-1.5,-.5,.5,1.5);
    float4 vx=j*(.014+.109*leque),vy=-.84+.078*j*j+.04*j;
    float4 dx=q.x-.17*j,dy=float4(q.y+.05);
    float4 u=clamp((dx*vx+dy*vy)/(vx*vx+vy*vy),0.,1.);
    dx-=u*vx;
    dy-=u*vy;
    float4 d2=dx*dx+dy*dy;
    float ded=sqrt(min(min(d2.x,d2.y),min(d2.z,d2.w)))-(.096+.026*q.y);
    palma=min(palma,ded);
    float2 disco=float2(p.x,(p.y+.46)*2.58);
    float anel=length(disco)-.69*abre;
    float mao=mostra*(1.-smoothstep(-.012,.015,palma));

    tinta=max(mao,.91*abre*(1.-smoothstep(-.08,0.,anel)))+.69*batidas.x*fio(r,.94);
    luzV=abre*(1.-mao)*(1.6*brilho(anel,.032)+.41*brilho(anel,.13));
    luzV+=mostra*(1.47*brilho(palma,.02)+.32*brilho(palma,.074));
    luzV+=batidas.x*1.4*brilho(r-.94*batidas.y,.028);
    ${t?`
      float pulso=fase(t,.67,.99);
      if(t>.57&&t<.91){
        float fissura=abs(fract(1.43*a+.047*sin(22.*r)+.013*sin(51.*r))-.5);
        luzV+=batidas.x*fio(fissura,.059)*fio(r-.58,.46)*(1.-mao);
      }
      luzV+=batidas.z*1.54*brilho(r-.9*sai(pulso),.026);
      if(recolhe>0.)luzV+=recolhe*abre*fio(sin(3.*a+11.*r+22.*t),.28)*fio(r,.96);
      ouro=abre*(1.-mao)*(glifos(disco,.86*abre,t*3.,15.)+glifos(disco,.53*abre,-t*4.,10.));
      ouro+=mostra*(brilho(palma+.038,.012)+glifos(q-float2(0.,.09),.157,-2.*t,6.));
    `:""}
  `,"uniform float3 batidas;")],ja["Taqat Thenebris "+a]=[t?1830:1220,Fa(`
    float2 casa=abs(eixo.x*eixo.y)<.01?floor(p+.5):floor(p+escala*.5)+.5-escala*.5;
    float2 normal=float2(-eixo.y,eixo.x);
    if(abs(dot(casa,normal))>.49)return half4(0.);
    float x=dot(p,eixo)*max(abs(eixo.x),abs(eixo.y))/escala+.5;
    float y=dot(p,normal);
    if(x<0.||x>1.||abs(y)>.5)return half4(0.);
    ${t?`
      float junta=smoothstep(.26,.51,t);
      float volta=smoothstep(.72,.98,t);
      float ondaX=1.-volta;
      float feixe=smoothstep(.38,.54,t)*(1.-smoothstep(ondaX-.08,ondaX,x));
      float d=abs(y)-.14-.017*sin(29.*x-32.*t);
      float espiral=.345*(1.-junta)*sin(20.*x-23.*t);
      float corrente=abs(abs(y)-abs(espiral));
      float grao=fract(17.*x+3.*t)-.5;
      tinta=(1.-smoothstep(.0,.052,d))*feixe+fio(corrente,.064)*(1.-junta);
      luzV=(1.-junta)*(brilho(corrente,.029)+.42*brilho(corrente,.09));
      luzV+=feixe*(1.62*brilho(d,.028)+.59*brilho(d,.088));
      ouro=(1.-junta)*fio(abs(grao)*.41+abs(corrente-.061),.06);
      ouro+=feixe*brilho(d-.07,.016)+sino(volta)*brilho(x-ondaX,.024)*fio(y,.39);
    `:`
      float ponta=fase(t,.19,.44)*1.1;
      float sulco=smoothstep(x,x+.075,ponta)*(1.-smoothstep(x,x+.27,fase(t,.46,.94)*1.3));
      float curva=abs(y)-.38*(1.-sai(fase(t,.04,.36)))*abs(sin(10.*x+3.*t));
      tinta=sulco*fio(y,.12);
      luzV=sulco*brilho(abs(y)-.057,.02)+1.63*brilho(ponta-x,.038)*fio(y,.19);
      luzV+=sino(fase(t,0.,.37))*brilho(curva,.018);
    `}
  `)],ja["Redirecionar Ataque "+a]=[t?1680:1170,Fa(`
    p+=recuo;
    float x=dot(p,eixo)+par*.5,y=dot(p,float2(-eixo.y,eixo.x));
    float voo=fase(t,${t?".48":".27"},.86);
    float u=x/par;
    float dobra=${t?".34*min(1.,par)*max(0.,1.-abs(u-.37)*3.)":"0."};
    float d=y+dobra;
    float abre=batidas.x;
    float entrada=min(.51,par*.17);
    float2 q=float2((x-entrada)*2.17,y);
    float b=length(q)-.48*abre;
    float fioGolpe=smoothstep(entrada-.08,entrada,x)*rastro(u,entrada/par+voo*(.93-entrada/par),${t?".54":".34"})*smoothstep(0.,.13,voo);
    tinta=fioGolpe*fio(d,.124)+abre*(1.-smoothstep(-.045,.012,b));
    luzV=1.65*abre*brilho(b,.041)+fioGolpe*brilho(d,.047)*1.55;
    luzV+=brilho(x-entrada,.19)*fio(y,.16)*batidas.y;
    ${t?`
      float segunda=batidas.z;
      float2 saida=gira(float2(x-par*.37,y+.34*min(1.,par)),-.49)*float2(2.15,1.);
      float c=length(saida)-.39*segunda;
      tinta+=segunda*(1.-smoothstep(-.045,.012,c));
      luzV+=segunda*1.63*brilho(c,.043);
      ouro=abre*(glifos(q,.62*abre,3.*t,10.)+glifos(q,.37*abre,-4.*t,8.));
      ouro+=segunda*glifos(saida,.48*segunda,-3.*t,9.);
      ouro+=1.6*fioGolpe*brilho(d,.021)+sino(fase(t,.21,.52))*fio(length(q),.18);
    `:""}
  `,"uniform float3 batidas;uniform float2 recuo;")]}ja["Thenebris Hudur"]=[1550,Fa(`
  if(r>=1.)return half4(0.);
  float dobra=batidas.x;
  float d=r-dobra-.034*sin(12.*a+9.*t);
  tinta=.88*fio(r,.97)*smoothstep(.0,.45,t);
  luzV=brilho(d,.021)+.62*brilho(d-.086,.035);
  luzV+=batidas.y*fio(fract(2.55*a+1.26*r-1.57*t)-.5,.065)*fio(r-.52,.43);
  ouro=brilho(d,.04)*batidas.z;
  op*=1.-smoothstep(.91,1.,r);
`,"uniform float3 batidas;")];ja["Espelho Negro"]=[1330,Fa(`
  float2 q=gira(p,.24)*float2(1.46,1.);
  float d=length(q)-.49*sai(fase(t,0.,.34))*(1.-smoothstep(.72,.95,t));
  tinta=1.-smoothstep(-.03,.03,d);
  luzV=1.47*brilho(d,.024)+tinta*.36*brilho(q.y-q.x*.46+.056*sin(8.*q.x+5.*t)-1.54*t+.79,.051);
  ouro=brilho(d-.039,.012)+.71*fio(q.x,.018)*fio(abs(q.y)-.55,.093);
`)];ja["Passo Nebuloso"]=[1270,Fa(`
  float u=par>.5?fase(t,.32,.97):1.-fase(t,.05,.61);
  float d=r-.59*u;
  float espiral=sin(3.*a+14.*r+(par-.5)*22.*t);
  op*=sino(u)*fio(r,.9);
  tinta=.54*fio(d,.32);
  luzV=brilho(d+.087*espiral,.055)+.64*fio(d,.31)*(.6+.49*espiral);
  return half4(half3(float3(.77,.83,1.)*op*sat(luzV)),half(op*sat(luzV+tinta)));
`)];ja["Troca de Portais"]=[1240,Fa(`
  float2 q=float2(p.x,(p.y-.32)*2.54);
  float d=length(q)-.66*sino(t);
  tinta=.88*(1.-smoothstep(-.06,0.,d));
  luzV=1.61*brilho(d,.04)+tinta*brilho(d+.22+.081*sin(5.*a+13.*t),.044);
  ouro=glifos(q,.77*sino(t),(par-.5)*5.*t,10.)+sino(fase(t,.41,.61))*fio(q.y,.06)*fio(q.x,.89);
`)];ja["Portal do Destino"]=[1380,Fa(`
  float2 q=gira(p,3.14*sai(fase(t,.18,.83)));
  float d=r-.59*sino(t);
  tinta=.81*fio(d,.13);
  luzV=1.34*brilho(d,.032)+brilho(d-.088,.016);
  ouro=glifos(q,.69*sino(t),0.,12.)+brilho(abs(q.x)-.61*abs(q.y),.02)*fio(q.y,.4)*sino(t);
`)];function pn(a,{de:t,destinos:e,cel:o,area:s,pontos:n},r){const i=a.n,f=e[0];if(!f)return[];function l(c,p,d=2,h=0,m={x:1,y:0}){return{lado:p,position:{x:c.x-p/2,y:c.y-p/2},tok:c.id,uni:{escala:d,par:h,eixo:m}}}function u(c,p){const d=p.x-c.x,h=p.y-c.y,m=Math.hypot(d,h);return m?{x:d/m,y:h/m}:{x:1,y:0}}if(i.startsWith("Taqat ")){if(!o.length)return[];const c=s.ang*Math.PI/180;return[l(f,r*o.length,o.length,0,{x:Math.cos(c),y:Math.sin(c)})]}if(i.startsWith("Palma "))return s?[l(f,2*r*s.R)]:[];if(i.startsWith("Redirecionar ")){const c=Math.hypot(t.x-f.x,t.y-f.y)/r,p=l({x:(t.x+f.x)/2,y:(t.y+f.y)/2},(c+2)*r,c+2,Math.max(.01,c),u(t,f)),d=(i.endsWith(" II")?1.86:1.54)*r;p.largura=Math.min(p.lado,Math.abs(t.x-f.x)+2*d),p.altura=Math.min(p.lado,Math.abs(t.y-f.y)+2*d);const h=(p.lado-p.largura)/2,m=(p.lado-p.altura)/2;return p.position.x+=h,p.position.y+=m,p.uni.recuo={x:h/r,y:m/r},[p]}return s?.f==="emanacao"?[l(t,r*(s.blk.n+2*s.R))]:i==="Ataque Guiado"?n.length?[l(n[0],1.65*r,1.65,0,u(n[0],f))]:[]:i==="Portal"||i==="Passo Nebuloso"?n.map((c,p)=>l(c,1.86*r,2,p)):i==="Troca de Portais"?e.slice(0,2).map((c,p)=>l(c,4*(c.r||r/2),2,p)):i==="Espelho Negro"?[l(n[0]||f,r*1.5,1.5)]:[l(f,4*(f.r||r/2))]}const mn=(a,t,e)=>Math.max(0,Math.min(1,(a-t)/(e-t))),fo=(a,t,e)=>Math.sin(Math.PI*mn(a,t,e)),We=(a,t,e)=>1-(1-mn(a,t,e))**3,yf=a=>({x:fo(a,.57,.91),y:We(a,.57,.91),z:fo(a,.67,.99)}),vf=a=>({x:fo(a,0,.73),y:fo(a,.14,.48),z:fo(a,.27,.98)}),qf=a=>({x:.94-.69*We(a,.13,.54)+.76*We(a,.71,.91),y:fo(a,.06,.67),z:fo(a,.71,.95)});function wf(a,t,e){const[o,s]=ja[a.n],n=a.n.startsWith("Palma ")?yf:a.n.startsWith("Redirecionar ")?vf:a.n==="Thenebris Hudur"?qf:null;return pn(a,t,e).map(r=>{const i={...r.uni,lado:r.lado,fim:+!!a.encerrarTrevas};n&&(i.batidas=n(0));const f=n?(l,u)=>{l.uniforms.find(c=>c.name==="batidas").value=n(u)}:void 0;return{...r,shader:s,ms:a.encerrarTrevas?650:o,uni:i,mover:f,reserva:!!n}})}function zf(a,t,e,o,s){if(Object.hasOwn(ct,e.n))for(const[n,r]of pn(e,o,s).entries())a.push({id:t+":trevas:"+n,tok:r.tok,tipo:"aura",sksl:e.n,w:r.lado,...r.position,z:1,camada:o.area?"DRAWING":"ATTACHMENT",uni:Object.entries(r.uni).map(([i,f])=>({name:i,value:f}))})}const dn=ka+`
const float TAU=6.2831853;
float2 gira(float2 q,float a){
  float c=cos(a),s=sin(a);
  return float2(q.x*c-q.y*s,q.x*s+q.y*c);
}
float grao(float n){return fract(73.17*fract(n*.193+1.19)*fract(n*.317+.73));}
float2 polar(float a){return float2(cos(a),sin(a));}
float faceta(float2 q){
  return max(max(abs(q.y+.155*q.x),abs(q.x-.15*q.y)),max(abs(.74*q.x+.68*q.y),abs(.69*q.x-.82*q.y))*1.06);
}
float4 mineral(float2 q,float d,float tom){
  float luz=.32-.24*q.y-.13*q.x+.17*step(q.x*.67,q.y)+.12*step(q.y,-.5*q.x);
  float veio=1.-smoothstep(.015,.043,abs(q.y+.38*q.x+.24+.07*sin(6.*q.x)));
  float3 terra=mix(float3(.17,.078,.048),float3(.86,.55,.30),sat(luz+tom));
  terra+=float3(.62,.42,.23)*(.45*veio+.79*brilho(d-.88,.049)*sat(.63-q.y));
  terra*=1.-.68*smoothstep(.92,.98,d);
  return float4(min(terra,float3(1.)),1.)*(1.-smoothstep(.97,1.02,d));
}
float4 rocha(float2 q){return mineral(q,faceta(q),0.);}
float4 cobre(float4 fundo,float4 topo){return topo+(1.-topo.a)*fundo;}
float4 ouro(float k){return float4(1.,.69,.28,1.)*sat(k);}
float4 poeira(float k){return float4(.8,.53,.31,1.)*sat(k);}
float4 lascas(float2 p,float u,float tam,float limite){
  float4 c=float4(0.);
  if(u<=0.||u>=1.)return c;
  for(int i=0;i<10;i++){
    float j=float(i);
    if(j<limite){
      float h=grao(j+8.);
      float2 q=p-tam*float2((h-.5)*3.3*u,-(.65+grao(j+5.)*2.7)*u+3.28*u*u);
      q=gira(q,h*6.+u*(3.+j))/(.145*tam*(1.-u*.84)*(.48+h));
      c=cobre(c,rocha(q)*smoothstep(0.,.065,u));
    }
  }
  return c*(1.-smoothstep(.68,1.,u));
}
float4 gume(float2 p){
  float x=p.x+.08;
  float w=max(.001,min(.126+.026*x,(.96-x)*.48));
  float d=max(abs(p.y)/w,abs(x-.24)/.72);
  float4 c=mineral(float2(x,p.y/w),d,.13);
  c=cobre(c,ouro(fio(p.y+.89*w,.026)*fio(x-.24,.70)));
  c=cobre(c,rocha((p+float2(.52,0.))/float2(.087,.246)));
  return cobre(c,rocha((p+float2(.73,0.))/float2(.15,.061)));
}
`,Mf=dn+`
uniform float prog;
uniform float budget;
uniform float lado;
uniform float escala;
uniform float2 eixo;
uniform float fim;
uniform float ordem;
half4 main(float2 coord){
  float2 p=(coord-.5*lado)/escala;
  float2 z=float2(dot(eixo,p),dot(float2(-eixo.y,eixo.x),p));
  float t=prog;
  float4 cor=float4(0.);
`,co=a=>Mf+a+"return half4(cor);}",hn=`
half4 anelAjudante(float2 p,float tempo){
  float r=length(p);
  if(r<.745||r>.985)return half4(0.);
  float a=atan(p.y,p.x)*.7957747+tempo*.118;
  float j=floor(a+.5);
  float ciclo=tempo*1.58+j*2.513274;
  float x=fract(a+.5)-.5;
  float y=r-.863-.031*sin(ciclo);
  float d=max(abs(y)*13.8,abs(x)*8.4+abs(y)*5.8);
  float alpha=(1.-smoothstep(.78,1.,d))*(.68+.16*sin(ciclo));
  float3 tom=mix(float3(.49,.24,.09),float3(.99,.79,.43),smoothstep(-.057,.052,-y-.34*x));
  return half4(half3(tom*alpha),half(alpha));
}`,Af=hn+co(`
  float f=fase(t,.07,.71);
  float abaixa=.09*sino(fase(t,.66,.82));
  float4 corpo=float4(0.);
  float2 b=p-float2(0.,abaixa);
  float2 q=float2(abs(b.x),b.y);
  // Duas botas, tronco, punhos e cabeça surgem em estratos.
  corpo=rocha((q-float2(.24,.61))/float2(.185,.26));
  corpo=cobre(corpo,rocha((b-float2(0.,.09))/float2(.415,.38)));
  corpo=cobre(corpo,rocha((q-float2(.57,.15))/float2(.153,.31)));
  corpo=cobre(corpo,rocha((q-float2(.49,-.14))/float2(.222,.20)));
  corpo=cobre(corpo,rocha((b+float2(0.,.486))/float2(.339,.315)));
  corpo=cobre(corpo,ouro(fio(q.x-.145,.072)*fio(q.y+.48,.044)*smoothstep(.63,.73,t)));
  float frente=.96-1.91*f;
  float arco=length(p*float2(.78,1.6)-float2(0.,1.25));
  cor=poeira(brilho(arco-.61,.11)*sino(t));
  if(fim<.5){
    cor=cobre(cor,corpo*smoothstep(frente-.08,frente+.06,b.y)*(1.-smoothstep(.8,1.,t)));
    for(int i=0;i<9;i++){
      float j=float(i);
      float u=fract(2.7*t+j*.29);
      float2 centro=float2((grao(j)-.5)*(1.94-u),mix(.86,frente,u)-sino(u)*.47);
      cor=cobre(cor,rocha(gira(p-centro,u*5.)/.091)*sino(u)*(1.-f));
    }
  }
  if(fim<.5&&t>.77){
    cor=cobre(cor,float4(anelAjudante(p/1.29,t-1.))*smoothstep(.77,.94,t));
  }
  float queda=fim>.5?t:fase(t,.65,1.);
  cor=cobre(cor,lascas(p-float2(0.,fim>.5?0.:.48),queda,.84,budget));
`),kf=`
  float r=length(p);
  float setor=(atan(p.y,p.x+.00001)/TAU+.5)*10.;
  float j=floor(setor);
  float u=fase(forma,.057*abs(j-7.),.62+.057*abs(j-7.));
  float2 q=float2((fract(setor)-.5)*2.13,(r-1.05-.48*(1.-sai(u)))/.194);
  q.y+=.25*abs(q.x);
  float d=max(max(abs(q.x),abs(q.y)),.635*(abs(q.x)+abs(q.y)));
  cor=mineral(q,d,.084)*smoothstep(0.,.2,u);
  cor=cobre(cor,ouro(.78*brilho(q.y+.83,.086)*fio(q.x,.8)*u*(.6+.38*cos(relogio*2.+j))));
`,jf=`
  float a=atan(p.y,p.x+.00001);
  float r=length(p)+.034*cos(7.*a)+.048*sin(11.*a);
  float faixa=(r-.83)/.33;
  float x=(a/TAU+.5)*15.+.17*sin(faixa*5.+a*4.);
  float2 q=float2(2.*fract(x)-1.,2.*faixa-1.+.28*sin(floor(x)*5.));
  float d=faceta(q);
  float mascara=smoothstep(.55,.98,forma);
  float nervo=brilho(d-.96,.064);
  cor=poeira(.6*nervo*forma);
  cor=cobre(cor,mineral(q,d,grao(floor(x))*.38-.29)*mascara);
  cor=cobre(cor,ouro(.2*nervo*(.65+.35*sin(relogio*1.9+a*3.))*forma));
`,Nf=`
  float2 q=abs(p);
  float2 v=float2(min(q.x,q.y),max(q.x,q.y));
  float x=v.x/(.79*forma+.001);
  float h=v.y-1.27+.15*abs(x)-.044*sin(relogio*3.1-abs(x)*3.);
  float junta=fract(x*4.+.5);
  float d=max(abs(x),max(abs(h)/.092,abs(junta-.5)*2.12));
  cor=mineral(float2(x,h*8.),d,.05);
  cor=cobre(cor,ouro((.35+.59*brilho(x-fract(relogio*.8),.17))*brilho(h-.076,.03)*fio(x,1.)));
  cor*=smoothstep(0.,.14,forma);
`,If=`
  for(int i=0;i<3;i++){
    float j=float(i);
    if(j<saldo){
      float u=fase(forma,j*.19,.61+j*.19);
      float ang=relogio*1.48+j*TAU/3.-1.57;
      float2 q=p-polar(ang)*(1.34+.05*sin(3.*relogio+j));
      q.y-=.74*(1.-sai(u));
      cor=cobre(cor,gume(gira(q,-ang-1.16)/.71)*smoothstep(0.,.27,u));
    }
  }
`,Ef={"Armadura de Terra":kf,"Casca Rochosa":jf,[Ma]:If,"Escudo Pétreo":Nf},Zt={[la]:hn+`
    uniform float time;
    uniform float2 size;
    half4 main(float2 coord){
      float2 p=coord/size*2.-1.;
      return anelAjudante(p,time);
    }`},Sa={[la]:[1850,Af],"Arremessar Rocha":[1580,co(`
    float u=fase(t,.16,.72),v=fase(t,.71,1.);
    float peso=smoothstep(0.,.17,t)*(1.-smoothstep(.715,.78,t));
    float2 q=gira(p,-u*2.56)/(.73+.14*sino(u));
    cor=poeira(.45*sino(u)*brilho(z.y,.23)*rastro(z.x,-.31,1.64));
    cor=cobre(cor,rocha(q)*peso);
    cor=cobre(cor,ouro(.77*onda(p,sai(v)*1.34,.095)*sino(v)));
    cor=cobre(cor,lascas(p,v,1.13,budget));
  `)],"Lanças de Terra":[1740,co(`
    float atraso=.144*ordem;
    float u=fase(t,.21+atraso,.48+atraso),v=fase(t,.47+atraso,.71+atraso);
    if(t<.02||t>=.71+atraso)return half4(0.);
    // Só sombrear as faces da haste e da ponta dentro da faixa de voo.
    if(t<.54+atraso&&abs(z.y)<.4){
      float forma=smoothstep(.02,.21,t)*(1.-smoothstep(.48+atraso,.54+atraso,t));
      float2 q=z/float2(.88,.09);
      cor=poeira(.6*brilho(z.y,.12)*rastro(z.x,0.,1.65)*sino(u));
      if(abs(z.y)<.093&&abs(z.x)<.9)cor=cobre(cor,mineral(q,max(abs(q.x),abs(q.y)),.04)*forma);
      float2 ponta=(z-float2(.58,0.))/float2(.63,.236);
      float d=max(-ponta.x,abs(ponta.y)+.61*ponta.x+.4);
      if(d<1.02)cor=cobre(cor,mineral(ponta,d,.26)*forma);
      cor=cobre(cor,ouro(.84*fio(z.y,.028)*fio(z.x-.32,.86)*forma));
    }
    if(v>0.&&v<1.){
      // Descartar toda a região fora do leque. Calcular giro e facetas
      // somente quando o pixel está dentro do raio da lasca.
      float2 b=p/.8-float2(0.,3.28*v*v);
      // Raio máximo da lasca: sqrt(1.55) * .145 * 1.48 < .27.
      float margem=.27*(1.-v*.84);
      if(abs(b.x)<1.65*v+margem&&b.y<margem-.65*v&&b.y>-margem-3.35*v){
        float queda=smoothstep(0.,.065,v)*(1.-smoothstep(.68,1.,v));
        for(int i=0;i<10;i++){
          float j=float(i);
          float centroY=(-.65-grao(j+5.)*2.7)*v;
          if(j<budget&&abs(b.y-centroY)<margem){
            float h=grao(j+8.);
            float2 q=b-float2((h-.5)*3.3*v,centroY);
            float r=.145*(1.-v*.84)*(.48+h);
            if(dot(q,q)<1.55*r*r)cor=cobre(cor,rocha(gira(q,h*6.+v*(3.+j))/r)*queda);
          }
        }
      }
    }
  `)],Fissura:[1280,co(`
    // Apenas a célula em que a frente se encontra.
    float u=fract(t*ordem);
    float y=z.y+.107*sin(9.*z.x)+.055*sin(17.*z.x);
    float ponta=2.8*u-1.4;
    float op=smoothstep(0.,.14,u)*(1.-smoothstep(.84,1.,u));
    float h=brilho(y,.13)*smoothstep(-.22,0.,ponta-z.x);
    cor=poeira(.48*onda(z-float2(ponta,0.),.38,.25));
    cor=cobre(cor,float4(.13,.046,.02,1.)*h);
    cor=cobre(cor,ouro(brilho(y-.124,.043)*h*2.));
    cor=cobre(cor,lascas(p-float2(0.,.05),u,.61,budget)*.84)*op;
  `)]};Sa["Fissura I"]=Sa.Fissura;Sa["Fissura II"]=[Sa.Fissura[0],co(`
    // O veio principal rompe duas placas. As fendas laterais se abrem
    // atrás da frente, antes da cortina de poeira de cada casa.
    float u=fract(t*ordem),frente=2.8*u-1.4;
    float y=z.y+.107*sin(9.*z.x)+.055*sin(17.*z.x);
    float avanco=smoothstep(-.24,.05,frente-z.x);
    float ramo=abs(abs(y)-max(0.,.49+.53*z.x+.084*sin(12.*z.x)));
    float fenda=min(abs(y),ramo+.032);
    float crista=brilho(fenda-.15,.055)*avanco;
    cor=poeira(.62*onda(z-float2(frente,0.),.48,.21));
    cor=cobre(cor,float4(.11,.041,.018,1.)*avanco*(1.-smoothstep(.045,.17,fenda)));
    cor=cobre(cor,ouro(crista*(.51+.48*brilho(frente-z.x,.46))));
    cor=cobre(cor,lascas(p,u,.84,budget));
    cor*=smoothstep(0.,.12,u)*(1.-smoothstep(.79,1.,u));
  `)];const Rf=co(`
  float v=fase(t,.52,1.);
  float u=fase(t,0.,.59);
  float2 q=ordem>.5?gira(z,1.35-u*2.84):z;
  float b=1.-smoothstep(.53,.68,t);
  cor=poeira(.61*brilho(q.y,.069)*rastro(q.x,.36,1.54)*sino(u));
  cor=cobre(cor,gume(q)*b);
  if(ordem>.5)cor=cobre(cor,ouro(.91*onda(q,.94,.045)*smoothstep(-.02,.54,q.x)*sino(u)));
  cor=cobre(cor,lascas(p,v,.91,budget));
`);for(const[a,t]of Object.entries(Ef)){const e=a===Ma?1240:a==="Escudo Pétreo"?770:1350;Zt[a]=dn+`
    uniform float time;
    uniform float2 size;
    uniform float saldo;
    half4 main(float2 coord){
      float2 p=(coord/size-.5)*${a===Ma?"4.3":"3.32"};
      float4 cor=float4(0.);
      float forma=1.,relogio=time;
      ${t}
      return half4(cor);
    }`,Sa[a]=[e,co(`
    float saldo=3.,relogio=t-1.;
    float forma=fim>.5?1.-t:t;
    if(fim>.5)p.y-=1.65*t*t;
    ${t}
    float angulo=atan(p.y,p.x+.00001);
    float frente=length(p)-(.61+.72*forma);
    cor=cobre(cor,ouro(brilho(frente,.055)*sino(t)*(.58+.38*sin(angulo*12.))));
    cor=cobre(cor,lascas(p-float2(0.,.48),fim>.5?t:fase(t,.33,1.),1.06,budget));
    if(fim>.5)cor*=1.-smoothstep(.62,1.,t);
  `)]}const bt=(a,t,e)=>Math.max(0,Math.min(1,(a-t)/(e-t))),ue=(a,t)=>{const e=Math.hypot(a,t);return e?{x:a/e,y:t/e}:{x:1,y:0}};function Tf(a,t,e,o,s=[],n){const r=a.n;if(!e.length||!Object.hasOwn(Sa,r))return[];const[i,f]=Sa[r],l=!!a.encerrarTerra,u=(m,x,y,q,v=0,w=!1,M)=>{const z=k=>{const{x:O,y:I}=m(k);return{x:O-y/2,y:I-y/2}};return{position:z(0),lado:y,tok:M,ms:l?780:i,shader:f,uni:{lado:y,escala:x,eixo:q,ordem:v,fim:Number(l)},mover:w?(k,O)=>{k.position=z(O)}:void 0}},c=e[0],p={x:1,y:0};if(/^Fissura( I{1,2})?$/.test(r)){if(!s.length)return[];const m=y=>{const[q,v]=s[Math.min(s.length-1,Math.floor(y*s.length))];return{x:(q+.5)*o,y:(v+.5)*o}},x=n.ang*Math.PI/180;return[u(m,o/2,o,{x:Math.cos(x),y:Math.sin(x)},s.length,!0)]}if(r===la){const m=c.r||o*.47;return[u(()=>c,m,3.52*m,p,0,!1,c.id)]}const d=t.r||o*.5;if(r==="Arremessar Rocha"){const m=c.x-t.x,x=c.y-t.y,y=ue(m,x);return[u(v=>{const w=bt(v,.16,.72),M=.56*d*bt(v,0,.16)*(1-w),z=Math.min(o*1.65,.24*Math.hypot(m,x));return{x:t.x+m*w-y.x*M,y:t.y+x*w-y.y*M-4*z*w*(1-w)}},d,4.2*d,y,0,!0)]}if(r==="Lanças de Terra")return Array.from({length:3},(m,x)=>{const y=e[x%e.length],q=ue(y.x-t.x,y.y-t.y),w=u(k=>{const O=bt(k,.21+.144*x,.48+.144*x)**2,I=d*1.13*(x-1)*(1-O);return{x:t.x+(y.x-t.x)*O-q.y*I,y:t.y+(y.y-t.y)*O+q.x*I}},.78*d,2.72*d,q,x,!0),M=.144*x,z=w.mover;return w.mover=(k,O)=>{z(k,O),O===1&&(k.visible=!1)},w.fase=k=>k<.21?k:k<.21+M?.21:k<.71+M?k:1,w});if(r===Ma&&a.lamina){const m=ue(c.x-t.x,c.y-t.y);return[{...u(q=>{const v=bt(q,0,a.corte?.35:.56)**(a.corte?.7:1.7),w=1.24*d*(1-v);return{x:t.x+(c.x-t.x)*v+m.x*w,y:t.y+(c.y-t.y)*v+m.y*w}},.89*d,3.44*d,m,+!!a.corte,!0),shader:Rf,ms:a.corte?890:1090}]}const h=c.r||o/2;return[u(()=>c,h,(r===Ma?4.3:3.32)*h,p,0,!1,c.id)]}function Of(a,t,e,o,s){if(!o||!Object.hasOwn(Zt,e.n)||e.n===la&&!o.id)return;const n=(o.r||s/2)*(e.n===la?2.58:e.n===Ma?4.3:3.32);a.push({id:t+":terra",tok:o.id,x:o.x-n/2,y:o.y-n/2,w:n,tipo:"aura",sksl:e.n,z:.7,uni:e.n===la?[]:[{name:"saldo",value:vs(e)}]})}function xn(a){const t=a?.metadata?.[V];return!t||t.semPv||t.pv==null||t.pv===""||!Number.isFinite(+t.pv)?null:+t.pv}const mr=a=>!a||(xn(a)??1)<=0;function Pf(a,t){const e=new Set;return async function(s,n,r){const i=s.id+":"+n.id,f=n.alvos[0],l=a.player.id;if(!(e.has(i)||!da(s,s.metadata[V],t(),l))){e.add(i);try{if(r){const[u]=await a.scene.items.getItems([f]);if(!mr(u))return}await a.scene.items.updateItems([s.id],u=>{const c=u[0],p=c?.metadata?.[V];if(!p?.efx||!da(c,p,t(),l))return;const d=p.efx.findIndex(h=>h.id===n.id&&h.n===la&&h.alvos?.[0]===f);d>=0&&p.efx.splice(d,1)})}finally{e.delete(i)}}}}const zo=a=>a==="Fado"||a==="Equinócio",as=a=>a==="Lanças de Terra"?15:a==="Troca de Portais"?6:a==="Equinócio"||bn(a)?9:0,bn=a=>["Grito de Guerra","Estrategista","Resposta Tática"].includes(a);function Sf(a,t){return a==="Guardião do Refúgio"?Math.max(0,Math.floor(ji(t).sab)):zo(a)||a==="Lanças de Terra"?3:a==="Troca de Portais"?2:a==="Kettō"||a==="Resposta Tática"?1:64}function xo(a,t,e=9){const o=(s,n)=>Math.max(0,s-n-t.n+1,n-s-a.n+1);return Es(o(a.x,t.x),o(a.y,t.y))<=e/1.5}const pa="Prancha Telúrica",gn=Na+"/prancha",Za=(a,t)=>Na+"/prancha:"+a+":"+t,yn=(a,t)=>Za(a,t)+":veios",gt=(a,t)=>(a?.efx||[]).find(e=>e.n===pa&&(!t||e.id===t)),Be=(a,t=!0)=>a.map(([e,o],s)=>[s?B.LINE:B.MOVE,e,o]).concat(t?[[B.CLOSE]]:[]),Cf=a=>Be([[-a*.46,-a],[a*.46,-a*.96],[a*.48,a],[-a*.42,a*.97]]),Lf=a=>[...Be([[-a*.26,-a*.6],[0,-a*.2],[-a*.08,a*.3],[a*.2,a*.72]],!1),...Be([[a*.24,-a*.78],[a*.1,-a*.3]],!1)];function Ft(a,t){const e=na(a,t);return{x:e.cx+e.r*1.08+t*.47,y:e.cy}}function $f(a,t,e,o){const s={[gn]:{tok:a.id,efx:t.id}},n=Io().id(Za(a.id,t.id)).name(pa).layer("PROP").position(o).zIndex(1).commands(Cf(e)).fillColor("#6a5236").fillOpacity(.92).strokeColor("#a8875c").strokeOpacity(1).strokeWidth(e*.035).disableAttachmentBehavior(["SCALE","ROTATION","COPY","LOCKED"]).metadata(s).visible(!t.voando);t.solta||n.attachedTo(a.id);const r=Io().id(yn(a.id,t.id)).name(pa+" · veios").layer("PROP").position(o).zIndex(2).commands(Lf(e)).fillOpacity(0).fillColor("#6a5236").strokeColor("#e0c48e").strokeOpacity(1).strokeWidth(e*.02).attachedTo(Za(a.id,t.id)).locked(!0).disableHit(!0).metadata(s).visible(!t.voando);return[n.build(),r.build()]}function Hf(){let a=Promise.resolve(),t=new Set;const e=new Map;return function o(s,n,r){const i=b.player.id,f=new Map(s.filter(p=>p.metadata?.[gn]).map(p=>[p.id,p])),l=[];for(const p of s){const d=p.metadata?.[V];for(const h of d?.efx||[])h.n===pa&&l.push({t:p,e:h,f:d})}const u=new Set(l.flatMap(({t:p,e:d})=>[Za(p.id,d.id),yn(p.id,d.id)])),c=[...f.keys()].filter(p=>!u.has(p));!l.length&&!c.length||(a=a.then(async()=>{let p=null;const d=async q=>q.por===i?!0:n!=="GM"?!1:(p??(p=new Set((await b.party.getPlayers()).map(v=>v.id))),!q.por||!p.has(q.por));c.length&&await b.scene.items.deleteItems(c).catch(()=>{});const h=[],m=[],x=[];for(const{t:q,e:v,f:w}of l){if(!da(q,w,n,i)||!await d(v))continue;const M=Za(q.id,v.id),z=f.get(M);if(!z){if(e.has(M)||e.set(M,Date.now()),Date.now()-e.get(M)<1100){t.has(M)||(t.add(M),setTimeout(()=>{t.delete(M),b.scene.items.getItems().then(O=>o(O,n,r)).catch(()=>{})},1150));continue}e.delete(M),h.push(...$f(q,v,r,v.solta||Ft(q,r)));continue}const k=!v.voando;v.solta&&(z.attachedTo||z.visible!==k)?m.push({id:M,e:v,mover:!!z.attachedTo}):!v.solta&&(z.attachedTo!==q.id||z.visible!==k)&&x.push({id:M,t:q,e:v,volta:z.attachedTo!==q.id})}h.length&&await b.scene.items.addItems(h).catch(console.warn);const y=[...m,...x];if(y.length){const q=new Map(y.map(w=>[w.id,w])),v=y.flatMap(w=>[w.id,w.id+":veios"]);await b.scene.items.updateItems(v,w=>w.forEach(M=>{const z=q.get(M.id)||q.get(M.id.replace(/:veios$/,"")),k=M.id.endsWith(":veios");M.visible=!z.e.voando,!k&&(z.e.solta?z.mover&&(M.attachedTo=void 0,M.position={x:z.e.solta.x,y:z.e.solta.y}):(M.attachedTo=z.t.id,z.volta&&(M.position=Ft(z.t,r))))})).catch(console.warn)}}).catch(console.warn))}}const Vf="Portal";function vn(a,t){return!a&&!t?null:Math.abs(a)>=Math.abs(t)?[Math.sign(a)||0,0]:[0,Math.sign(t)||0]}const Df=a=>[0-a[0]||0,0-a[1]||0];function Ff(a,t,e,o){return a===1?o[0]?Df(o[0]):[1,0]:vn(e.x-t.x,e.y-t.y)||[-1,0]}const qn=a=>Array.isArray(a)&&a.length===2&&a.every(t=>Array.isArray(t)&&t.length===2&&Math.abs(t[0])+Math.abs(t[1])===1);function os(a,t,e){const o=t.x-a.x,s=t.y-a.y,n=Math.hypot(o,s)||1,r=o/n,i=s/n,f=-i,l=r,u=e*.2,c=e*.06,p={x:t.x-r*u,y:t.y-i*u};return[[a.x+f*c,a.y+l*c],[p.x+f*c,p.y+l*c],[p.x+f*u*.85,p.y+l*u*.85],[t.x,t.y],[p.x-f*u*.85,p.y-l*u*.85],[p.x-f*c,p.y-l*c],[a.x-f*c,a.y-l*c]].map(([h,m],x)=>[x?B.LINE:B.MOVE,h,m]).concat([[B.CLOSE]])}function Ue(a,t,e,o){const s={x:a.x+t[0]*o*1.02,y:a.y+t[1]*o*1.02},n={x:a.x+t[0]*o*.3,y:a.y+t[1]*o*.3};return e?os(n,s,o):os(s,n,o)}const ts=(a,t)=>({x:Math.floor(a.x/t),y:Math.floor(a.y/t)});function Gf(){const a=new Map,t=new Set;let e=Promise.resolve();const o=(n,r,i,f)=>{t.add(n.id),a.set(n.id,{x:(r+.5)*f,y:(i+.5)*f}),e=e.then(()=>b.scene.items.updateItems([n.id],l=>l.forEach(u=>{const c=na(u,f);u.position={x:u.position.x+(r+.5)*f-c.cx,y:u.position.y+(i+.5)*f-c.cy}}))).catch(console.warn).finally(()=>t.delete(n.id))},s=(n,r,i,f,l)=>!n.some(u=>u.id!==r.id&&(u.visible||f==="GM")&&(()=>{const c=ta(u,l);return c.x<=i.x&&i.x<c.x+c.n&&c.y<=i.y&&i.y<c.y+c.n})());return function(r,i,f){const l=[];for(const h of r)for(const m of h.metadata?.[V]?.efx||[])m.n===Vf&&Array.isArray(m.pontos)&&m.pontos.length===2&&qn(m.lados)&&l.push(m);const u=r.filter(h=>["CHARACTER","MOUNT"].includes(h.layer)),c=[];for(const h of u){if(t.has(h.id))continue;const m=na(h,f),x=a.get(h.id);a.set(h.id,{x:m.cx,y:m.cy}),x&&(Math.abs(x.x-m.cx)>.5||Math.abs(x.y-m.cy)>.5)&&c.push({t:h,a:x,g:m})}const p=new Set(u.map(h=>h.id));for(const h of a.keys())p.has(h)||a.delete(h);if(!l.length||!c.length)return;const d=b.player.id;for(const{t:h,a:m,g:x}of c){const y=h.lastModifiedUserId;if(y?y!==d:i!=="GM")continue;const q=ta(h,f);for(const v of l){const w=ts(v.pontos[0],f);if(q.n!==1||q.x!==w.x||q.y!==w.y)continue;const[M,z]=v.lados,k=(w.x+.5)*f,O=(w.y+.5)*f;if((m.x-k)*M[0]+(m.y-O)*M[1]<=0){b.notification.show("Portal: entre pelo lado da seta.","WARNING");break}const I=ts(v.pontos[1],f),R={x:I.x+z[0],y:I.y+z[1]};if(i!=="GM"&&h.locked)break;if(!s(u,h,R,i,f)){const U={x:w.x+M[0],y:w.y+M[1]};b.notification.show("Portal: a saída está ocupada. A criatura é expulsa de volta.","WARNING"),s(u,h,U,i,f)?o(h,U.x,U.y,f):o(h,Math.floor(m.x/f),Math.floor(m.y/f),f);break}o(h,R.x,R.y,f);break}}}}const Lo=go+"/mapa",yt={"Olhar do Campeão":{k:"fraco",el:"Neutro"},"Segredo Viscoso":{k:"cura",el:"Criação"}},Wf=(a,t)=>t==="Olhar do Campeão"?a.app?.orig==="Campeão":t!=="Segredo Viscoso"||qs(a,t),Bf=["Espelho Negro","Invocar Espírito da Natureza I","Passo Nebuloso","Portal"],wn=["Prancha Telúrica","Casca Rochosa","Dança das Lâminas","Escudo Pétreo","Golpe Veloz","Passos Leves","Transmutação Bestial I","Transmutação Bestial II"],Uf=["Lanças de Terra","Troca de Portais","Guardião do Refúgio","Estrategista","Grito de Guerra","Fado","Equinócio"],Kf=/Ataque Furtivo|Estudar Alvo|Presa Jurada|Munições Rúnicas|Flechas Rúnicas|Indulgência e Julgamento|Ataque com Escudo|Inferioridade|Cura Acelerada|Passos do Vento|Precisão Elétrica|Segredo |Disparo |Tensionar|Dobra Mirada|Resposta Tática|Investida|Golpe Pesado|Impacto Elemental|Canalização Divina|Égide|Kiai|Kettō/;function Jf(a){return a.n==="Olhar do Campeão"?"alvo":a.n==="Segredo Viscoso"||zo(a.n)?"grupo":["Segredo Perfumado","Segredo Frutífero","Segredo Frondoso"].includes(a.n)?"eu":Va(a.n)?Va(a.n).f==="emanacao"?"eu":"area":Bf.includes(a.n)?"ponto":a.n==="Ataque Guiado"?"guia":Uf.includes(a.n)?"grupo":a.c==="Magia"?wn.includes(a.n)?"eu":"alvo":Kf.test(a.n)?"alvo":"eu"}function Ke(a,t,e,o,s,n){return zn(Va(a),t,e,o,s,n)}function zn(a,t,e,o,s,n){if(!a)return;a.alt&&n?.forma===a.alt.f&&(a={...a,...a.alt});const r=ta(t,o),i=Math.max(1,Math.round((s>0&&s<=60?s:a.t)/1.5)),f={f:a.f,R:i};if(a.f==="reta"&&a.l&&(f.W=Math.max(1,Math.round(a.l/1.5))),a.f==="emanacao")f.blk=r;else if(e){if(a.f==="quadrado")f.box=[Math.round(e.x/o-i/2),Math.round(e.y/o-i/2),i,i];else if(a.f==="circulo")f.o=[Math.round(e.x/o),Math.round(e.y/o)];else if(f.ang=45*Math.round(Math.atan2(e.y/o-r.y-r.n/2,e.x/o-r.x-r.n/2)*4/Math.PI),f.o=Rs(r,f.ang),f.W>1){const l=f.ang*Math.PI/180,u=r.x+r.n/2,c=r.y+r.n/2,p=e.x/o-u,d=e.y/o-c,m=Math.abs(Math.cos(l))>=Math.abs(Math.sin(l))-1e-9?d-p*Math.tan(l):p-d/Math.tan(l);f.lado=m<0?-1:1}}else return;return f}function _f(a){const t=Wi(),e=a.dpi;let o=null,s=Promise.resolve();const n=g=>s=s.then(g).catch(j=>{console.warn(j),o&&k("Não foi possível concluir. Confira as permissões."),b.notification.show("Não foi possível concluir a seleção. Confira a cena e as permissões.","WARNING")}),r=g=>g&&(g.visible||a.papel()==="GM")&&["CHARACTER","MOUNT","PROP"].includes(g.layer),i=g=>r(g)&&H(g)&&da(g,H(g),a.papel(),b.player.id),f=async g=>(await b.scene.items.getItems([g]))[0],l=()=>{if($i(o.n)){const g=o.de&&H(o.de)?.mana?.[0];if(o.opAuto&&o.op?.mana!==g&&(o.op=null,o.opAuto=!1),!o.op){if(!o.de)return!1;Hi.includes(g)&&(o.op={mana:g},o.opAuto=!0)}}return Cr(o.n)&&!o.op},u=()=>{const g=Va(o.n);return!!g&&!g.al},c=()=>o.n==="Flecha de Sangue",p=()=>o.criado?o.tipo==="area"&&!["circulo","quadrado"].includes(o.criado.ar.f)||o.tipo==="eu"?0:o.criado.al:o.lamina?9:!u()&&o.m||as(o.n)||(c()?1.5:o.n===la?7.5:["Arremessar Rocha","Cacos de Gelo"].includes(o.n)?15:["Absorção Sanguínea","Bênção de Aqua","Deteriorar Ferimento","Espelho Negro","Estouro Gélido","Chão Escorregadio","Nuvem de Neblina"].includes(o.n)?9:0)||(o.n==="Fissura no Ar"?15:o.n==="Invocar Espírito da Natureza I"?6:o.n==="Retorno"&&o.op?.mesmaOrigem?9:0);function d(g){if(!g||!o.de)return;const j=e(),A=ta(o.de,j),N=45*Math.round(Math.atan2(g.y/j-A.y-A.n/2,g.x/j-A.x-A.n/2)*4/Math.PI);return{f:"reta",R:4,ang:N,o:Rs(A,N)}}const h=()=>o.criado?zn(o.criado.ar,o.de,o.pontos[0],e()):o.prancha?d(o.pontos[0]):Ke(o.n,o.de,o.pontos[0],e(),u()?o.m:null,o.op);function m(){if(o.lamina||o.prancha)return null;const g=So(o.n);if(g?.c!=="Magia")return null;const j=o.de&&g.cont&&Sr(H(o.de),g)||g.r,A=u()?(o.op?.forma==="cone"&&Va(o.n).alt?"Cone "+Va(o.n).alt.t:Va(o.n).t)+" m":c()?"1,5 m da vítima":["Flecha Gélida","Volí Tyfónas"].includes(o.n)?"Arma":o.n==="Passo Nebuloso"?"6 m":Vi[o.n];return{r:o.r,m:o.m,baseR:j,baseM:A,tamanho:u()}}const x=()=>o.n==="Equinócio"&&!o.pontos.length;function y(g){const j=p();if(o.prancha||!j||u())return!0;if(o.n==="Chão Escorregadio"||o.n==="Estouro Gélido"){const[T,$,E]=Ke(o.n,o.de,g,e()).box;return xo(ta(o.de,e()),{x:T+Math.floor(E/2),y:$+Math.floor(E/2),n:1},j)}if(o.tipo==="ponto"||o.tipo==="guia"){const T={x:Math.floor(g.x/e()),y:Math.floor(g.y/e()),n:1};if(o.n==="Portal"){const $=o.pontos[0];return!$||$===g||o.pontos.length===2&&o.pontos[1]!==g?!0:xo({x:Math.floor($.x/e()),y:Math.floor($.y/e()),n:1},T,j)}return xo(ta(o.de,e()),T,j)}const A=Math.round(g.x/e()),N=Math.round(g.y/e());return xo(ta(o.de,e()),{x:A-1,y:N-1,n:2},j)}const q=()=>o.n==="Kettō"||zo(o.n)||as(o.n)||o.n==="Guardião do Refúgio"||p()>0,v=()=>o.criado?o.criado.qt:Sf(o.n,H(o.de));function w(g,j=o.alvos[0]){if(o.n===Q){const N=Il(g,o.de,a.papel(),b.player.id);if(N)return N}if(!r(g)||o.n!==Q&&g.layer==="PROP"&&!H(g))return"Escolha uma criatura visível.";if(o.n===la){if(g.id===o.de.id)return"Escolha o token do ajudante, diferente do conjurador.";const N=xn(g);if(N===null)return"Ative a barra de PV do ajudante antes de escolhê-lo.";if(N<=0)return"O ajudante precisa ter PV acima de zero."}if(o.n==="Kettō"&&(g.id===o.de.id||Rr(H(g))))return"Escolha outra criatura consciente.";if(o.lamina&&g.id===o.de.id||g.id===o.de.id&&["Guardião do Refúgio","Resposta Tática","Grito de Guerra"].includes(o.n))return"Escolha outra criatura.";const A=p();return c()&&!j?"":A&&!xo(ta(c()?j:o.de,e()),ta(g,e()),A)?"Escolha uma criatura a até "+A+" m.":zo(o.n)&&!Ee(o.casas,ta(g,e()))?"Escolha dentro da área.":""}function M(){if(o.criado&&o.tipo==="grupo")return o.alvos.length+"/"+v()+" criaturas"+(p()?" · até "+p().toLocaleString("pt-BR")+" m":"")+". Toque para alternar.";if(o.criado&&o.tipo==="alvo"&&!o.alvos.length)return"Escolha uma criatura"+(p()?" a até "+p().toLocaleString("pt-BR")+" m":"")+".";if(o.n===Q)return o.alvos.length?"Ficha temporária em "+o.alvos[0].name+". A original volta ao fim.":o.pontos.length?"Criar uma miniatura na casa selecionada.":"Toque numa casa livre ou em uma miniatura sua a até "+p()+" m.";if(o.lamina)return"Lâmina · corte a 1,5 m ou arremesso até 9 m.";if(o.prancha)return o.pergunta?"A prancha atingiu uma criatura?":(o.resumo?o.resumo+" · ":"")+"Toque na direção do arremesso (linha de 6 m). Cancelar estilhaça a prancha.";if(o.n===la)return"Escolha o token do ajudante com PV acima de zero a até "+p().toLocaleString("pt-BR")+" m.";if(o.n==="Kettō")return"Escolha um adversário que possa ver ou ouvir.";if(o.n==="Armadura de Terra")return"Toque · escolha uma criatura sem armadura.";if(c())return o.alvos.length?o.alvos.length===1?"2/2 · A mesma vítima ou alvo a até "+p()+" m dela.":"Ataque → magia":"1/2 · Escolha a vítima do ataque.";if(o.n==="Segredo Viscoso")return"Escolha 2 ou mais aliados afetados pela magia.";if(o.n==="Sede Carmesim")return"Selecione a criatura viva que você atingiu.";if(o.n==="Absorção Sanguínea")return"Selecione a criatura ferida por você.";if(o.tipo==="area"&&o.resumo)return o.resumo;if(o.n==="Troca de Portais")return o.alvos.length+"/2 criaturas voluntárias a até "+p()+" m.";if(o.n==="Lanças de Terra")return o.alvos.length+"/3 lanças · até "+p()+" m. Pode repetir o alvo.";if(x())return"Escolha o centro a até "+p()+" m. Depois, até 3 criaturas.";if(o.n==="Guardião do Refúgio")return v()?"SAB · "+o.alvos.length+"/"+v()+" outras criaturas. Toque para alternar.":"Sem alvos. Confira o modificador de Sabedoria na ficha.";if(zo(o.n))return o.alvos.length+"/3 escolhidas · "+o.resumo;if(bn(o.n))return(o.n==="Resposta Tática"?"1 aliado":o.alvos.length+" selecionados")+" · até 9 m"}function z(){return!o.de||l()||o.editando||x()||o.alvos.length>v()?!1:o.n===Q?o.alvos.length+o.pontos.length===1:o.n===la?o.alvos.length===1:c()?o.alvos.length===2:o.n==="Segredo Viscoso"?o.alvos.length>=2:o.tipo==="eu"?!0:o.tipo==="guia"?!!o.pontos.length&&!!o.alvos.length:["ponto","area"].includes(o.tipo)?o.pontos.length===(o.n==="Portal"?2:1):o.alvos.length>=(o.n==="Troca de Portais"?2:1)}function k(g){const j=o.de?M()||(o.n==="Passo Nebuloso"?"Escolha uma casa livre e visível a até "+(o.m??6)+" m.":o.tipo==="eu"?"Confirme o efeito no próprio conjurador.":o.tipo==="area"?"Toque na área ou direção e confirme.":o.tipo==="ponto"?o.n==="Portal"?o.pontos.length%2===0?"Entrada: ponha o dedo na casa e deslize para o lado da entrada.":"Saída: ponha o dedo na casa e deslize para o lado da saída.":"Toque na casa de destino.":o.tipo==="guia"&&!o.pontos.length?"Escolha uma casa e depois uma criatura.":o.tipo==="grupo"?"Toque nos alvos. Repita para desmarcar.":"Toque no alvo e confirme."):"Toque no conjurador que você controla.",A=o.alvos.map(W=>W.name||"Alvo").join(", "),N=new Set(o.alvos.map(W=>W.id)),T=W=>o.de?o.tipo==="eu"||!r(W)?!1:o.n===Q?!w(W):!q()||x()||o.tipo==="area"||o.tipo==="ponto"?!0:!w(W)&&(o.tipo!=="grupo"||o.alvos.length<v()||N.has(W.id)):i(W),$=o.tokens.filter(T).map(W=>[W.id,(N.has(W.id)?"✓ ":"")+(W.name||"Sem nome")]),E=x()||["area","ponto"].includes(o.tipo)||o.tipo==="guia"&&!o.pontos.length,D=o.de?o.n===Q?"Miniatura":o.n===la?"Token do ajudante":c()?o.alvos.length?"Alvo da magia":"Vítima do ataque":E?"Área centrada ou orientada pelo token":"Alvo":"Conjurador",P=o.n===Q&&o.op?o.cm??(o.de?Br(H(o.de)):1):null,F=g||(o.n===Q?j:"")||[o.de?.name,q()?j:o.resumo||j,A].filter(Boolean).join(" · "),L=[o.op?.acerto===!0?"Acertou":o.op?.acerto===!1?"Só disparo":"",o.op?.fase,o.op?.besta,o.op?.mana].filter(Boolean).join(" · "),Z=[o.r!=null?o.r?o.r+" rod.":"Instantânea":"",o.m!=null?o.m+" m":""].filter(Boolean).join(" · ");z()||(o.custo=null),t.postMessage({acao:"estado",cm:P,besta:P?Gs({...o.op,cm:P}):null,pergunta:!!o.pergunta,rotulo:o.prancha?"Arremessar":"",custo:o.custo,saldo:o.saldo,aviso:g,modal:o.modal,id:o.id,n:o.n,pronto:z(),lista:$,etapa:D,extra:L,antes:l(),config:m(),msg:[Z,F].filter(Boolean).join(" · ")})}const O=async()=>{o?.previa&&(await b.scene.local.deleteItems(o.previa),o.previa=null,o.resumo=null)};async function I(g){if(await O(),o.de){o.pontos.some(P=>!y(P))&&(o.pontos=[],o.alvos=[],g="Fora do alcance. Escolha de novo a até "+p()+" m.");const j=e(),A=h(),N=A?Re(A):[],T=Jo(N,j),$=[];if(q()){o.tokens=await b.scene.items.getItems(r),o.casas=new Set(N.map(L=>L.join(",")));const P=o.alvos.map(L=>o.tokens.find(Z=>Z.id===L.id)),F=c()?P[0]&&!w(P[0],null)?P.filter(L=>!w(L,P[0])):[]:P.filter(L=>!w(L)).slice(0,v());F.length!==o.alvos.length&&(g="Seleção mudou. Confira os alvos antes de confirmar."),o.alvos=F}const E=new Set([o.de,...o.alvos.filter(P=>P.id!==o.de.id)]);if(N.length){q()||(o.tokens=await b.scene.items.getItems(r));const P=new Set(N.map(_=>_.join(","))),F=o.tokens.filter(_=>(_.layer!=="PROP"||H(_))&&Ee(P,ta(_,j))),L=_=>{const ya=H(_);return ya&&ya.jog?.length?"pj":"npc"},Z=_=>!o.criado||o.criado.quem==="todos"||L(_)===L(o.de)==(o.criado.quem==="aliados"),W=zo(o.n)?o.alvos:F.filter(_=>(_.id!==o.de.id||!Ti(A))&&Z(_));o.ids=W.map(_=>_.id),o.atingidos=W.length;for(const _ of W)_.id!==o.de.id&&E.add(_);const Ia=Oi(A.f,A.R*1.5),wa=F.length+" na área · "+W.length+(W.length===1?" atingida":" atingidas");o.resumo=Ia+" · "+wa;const Ea=N.map(_=>_[0]),aa=(Math.min(...Ea)+Math.max(...Ea)+1)*j/2,ga=Math.min(...N.map(_=>_[1]))*j;[o.n+" · "+Ia,wa].forEach((_,ya)=>{const po=j*(ya?.21:.26),pt=po*Math.max(18,_.length);$.push(at().id(o.id+":info"+ya).plainText(_).textType("PLAIN").width(pt).height(po*1.45).fontSize(po).fontWeight(700).textAlign("CENTER").textAlignVertical("MIDDLE").padding(0).fillColor(ya?"#ffdf87":"#fff8ec").strokeColor("#150a07").strokeWidth(po*.1).position({x:aa-pt/2,y:ga-j*(ya?.31:.65)}).layer("TEXT").locked(!0).disableHit(!0).build())})}const D=(P,F,L)=>{for(let Z=0;Z<32;Z++)T.push([Z?B.LINE:B.MOVE,P+L*Math.cos(Z*Math.PI/16),F+L*Math.sin(Z*Math.PI/16)]);T.push([B.CLOSE])};for(const P of E){const F=na(P,j);D(F.cx,F.cy,F.r*1.04)}if(!A)for(const P of o.pontos)D(P.x,P.y,j*.4);o.n==="Portal"&&o.pontos.forEach((P,F)=>{const L=o.arrasto?.i===F&&o.arrasto.lado||o.lados?.[F];L&&T.push(...Ue(P,L,F===1,j))}),o.arrasto?.lado&&o.arrasto.i===o.pontos.length&&T.push(...Ue(o.arrasto.c,o.arrasto.lado,o.arrasto.i===1,j)),await b.scene.local.addItems([...$,Io().id(o.id).name("Prévia · "+o.n).layer("TEXT").locked(!0).disableHit(!0).commands(T).strokeColor("#ffdf87").strokeWidth(j*.035).fillColor("#f7be4a").fillOpacity(.15).build()]),o.previa=[o.id,...$.map(P=>P.id)]}k(g)}async function R(g=!0){if(!o)return;if(o.prancha&&!o.lancada)await ia(o).catch(console.warn);else if(o.prancha&&o.pergunta)return Y(!1);const{antes:j,modo:A,ferramenta:N,modal:T}=o;await O().catch(console.warn),o=null,await(T?b.modal:b.popover).close(go).catch(console.warn),N&&(g&&j&&j!==Lo&&(await b.tool.activateTool(j).catch(console.warn),A&&A!==go&&await b.tool.activateMode(j,A).catch(console.warn)),await b.tool.remove(Lo).catch(console.warn))}async function U(g){const j=g.criado&&Bi(g.criado);if(!j&&!So(g.n)&&!g.hab&&!Object.hasOwn(yt,g.n))return;o&&await R();const A=!j&&g.n==="Kettō"?"ketto":g.hab||"",N=g.origem?await f(g.origem):null;if(g.origem&&!i(N))return b.notification.show("Escolha uma ficha que você controla.","WARNING");const T=j?{n:"✦ "+j.n,c:"Criado"}:So(g.n)||{n:g.n,c:"Classe"},$=await b.scene.items.getItems(r);if(o={id:no(),n:T.n,hab:A,tipo:Jf(T),de:N,alvos:[],pontos:[],tokens:$},j&&Object.assign(o,{criado:j,tipo:j.alvo==="area"?j.ar.f==="emanacao"?"eu":"area":j.qt>1?"grupo":"alvo"}),g.lamina){const D=T.n===Ma&&N&&vs(H(N).efx?.find(P=>P.id===g.lamina));if(!D)return o=null,b.notification.show("Esta dança já terminou.","WARNING");Object.assign(o,{lamina:g.lamina,saldoLaminas:D,tipo:"alvo"})}if(g.prancha){if(T.n!==pa||!N||!gt(H(N),g.prancha))return o=null,b.notification.show("Esta prancha já se desfez.","WARNING");const[D]=await b.scene.items.getItems([Za(N.id,g.prancha)]);Object.assign(o,{prancha:g.prancha,tipo:"area",placa:D?{x:D.position.x,y:D.position.y}:Ft(N,e())})}const E={id:go,url:Mt("conjurar.html?id="+o.id),width:286,height:182};try{await b.popover.open({...E,anchorReference:"POSITION",anchorPosition:{left:10,top:64},transformOrigin:{horizontal:"LEFT",vertical:"TOP"},disableClickAway:!0,hidePaper:!0})}catch{o.modal=!0,await b.modal.open(T.c==="Magia"?{...E,height:380}:E)}if(!o.modal)try{o.antes=await b.tool.getActiveTool(),o.modo=await b.tool.getActiveToolMode().catch(()=>null),await b.tool.create({id:Lo,icons:[{icon:Mt("acao/area.svg"),label:"Escolher alvo"}],defaultMode:go}),o.ferramenta=!0,await b.tool.activateTool(Lo)}catch(D){console.warn(D),b.notification.show("Use a lista de criaturas para escolher o conjurador e os alvos.","WARNING")}await I()}async function K(g){if(!o||o.custo||o.pergunta||l()||o.editando)return;const j=r(g.target)?g.target.id:g.target?.attachedTo||g.target?.id;let A=j?await f(j):null;if(!r(A)&&g.pointerPosition){const N=g.pointerPosition;A=(await b.scene.items.getItems(r)).filter($=>{const E=na($,e());return Math.hypot(N.x-E.cx,N.y-E.cy)<=E.r}).sort(($,E)=>E.zIndex-$.zIndex)[0]}if(o.de){if(o.n===Q&&r(A)){const N=w(A);if(N)return o.pontos=[],o.alvos=[],I(N);o.alvos=[A],o.pontos=[]}else if(x()||["ponto","area"].includes(o.tipo)||o.tipo==="guia"&&!o.pontos.length){const N=g.pointerPosition;if(!y(N))return k("Escolha um ponto a até "+p()+" m.");if(o.n===Q&&(o.alvos=[]),(o.n!=="Portal"||o.pontos.length===2)&&(o.pontos=[],o.lados=[]),o.pontos.push(o.tipo==="area"||x()?N:{x:(Math.floor(N.x/e())+.5)*e(),y:(Math.floor(N.y/e())+.5)*e()}),o.n==="Portal"){const T=o.pontos.length-1,$=o.pontos[T],E=na(o.de,e());o.lados=(o.lados||[]).slice(0,T),o.lados[T]=g.lado||Ff(T,$,{x:E.cx,y:E.cy},o.lados)}}else if(o.tipo!=="eu"){if(!r(A))return k("Toque em uma criatura visível.");if(q()&&w(A))return k(w(A));if(A.id===o.de.id&&["Presa Jurada","Olhar do Campeão"].includes(o.n))return k("Escolha outra criatura.");if(c())o.alvos.length?o.alvos[1]=A:o.alvos.push(A);else if(o.n==="Lanças de Terra"){if(o.alvos.length===v())return k("As três lanças já têm alvo. Use Voltar para trocar.");o.alvos.push(A)}else if(o.tipo==="grupo")if(o.alvos.some(N=>N.id===A.id))o.alvos=o.alvos.filter(N=>N.id!==A.id);else if(o.alvos.length<v())o.alvos.push(A);else return k("Limite de "+v()+" atingido. Desmarque um alvo para trocar.");else o.alvos=[A]}}else{if(!i(A))return k("Toque num token com ficha que você possa editar.");o.de=A}await I()}async function X(g){const j=o.alvos[0],A=o.lamina;let N;await b.scene.items.updateItems([g.id],T=>{const $=T[0];if(!i($))return;const E=H($),D=ui(E,A,o.saldoLaminas);if(!D)return;const P=xo(ta($,e()),ta(j,e()),1.5);to(E,{efx:D},Ma+" · "+(P?"corte":"arremesso")+" · "+(o.saldoLaminas-1)+"/3",b.player.id),$.metadata[V]=E,N={n:Ma,tok:g.id,mira:!0,alvos:[j.id],lamina:!0,corte:P}});try{if(!N)return b.notification.show("O saldo de lâminas mudou. Abra o painel novamente.","WARNING");await b.broadcast.sendMessage(Ka,N,{destination:"ALL"})}finally{await R()}}async function ea(g){const j=e(),A=d(o.pontos[0]),N=A?Re(A):[];if(!N.length)return k("Toque na direção do arremesso.");const T=([F,L])=>Math.hypot(F+.5-A.o[0],L+.5-A.o[1]),$=N.reduce((F,L)=>T(L)>T(F)?L:F,N[0]),E={x:($[0]+.5)*j,y:($[1]+.5)*j},D=o.prancha;let P=!1;if(await b.scene.items.updateItems([g.id],F=>{const L=F[0],Z=H(L);!i(L)||!gt(Z,D)||(to(Z,{efx:Z.efx.map(W=>W.id===D?{...W,solta:E,voando:!0}:W)},pa+" · arremesso",b.player.id),L.metadata[V]=Z,P=!0)}),!P)return await R(),b.notification.show("Esta prancha já se desfez.","WARNING");o.lancada=!0,o.pergunta={fim:E},await O(),b.broadcast.sendMessage(Ka,{n:pa,tok:g.id,mira:!0,el:"Terra",fase:"voo",pontos:[o.placa,E]},{destination:"ALL"}).catch(console.warn),k()}async function Y(g){const{fim:j}=o.pergunta,A=o.prancha,N=o.de.id;await b.scene.items.updateItems([N],T=>{const $=T[0],E=H($);if(!E||!gt(E,A))return;const D=g?E.efx.filter(P=>P.id!==A):E.efx.map(P=>P.id===A?(({voando:F,...L})=>L)(P):P);to(E,{efx:D},pa+(g?" · estilhaçou":" · no campo"),b.player.id),$.metadata[V]=E}).catch(console.warn),g&&b.broadcast.sendMessage(Ka,{n:pa,tok:N,mira:!0,el:"Terra",fase:"estilhaca",pontos:[j]},{destination:"ALL"}).catch(console.warn),o.prancha=null,await R()}async function ia(g){const j=g.prancha,A=g.de?.id;if(!j||!A)return;const[N]=await b.scene.items.getItems([Za(A,j)]).catch(()=>[]),T=N?{x:N.position.x,y:N.position.y}:g.placa;let $=!1;await b.scene.items.updateItems([A],E=>{const D=E[0],P=H(D);!P||!gt(P,j)||(to(P,{efx:P.efx.filter(F=>F.id!==j)},pa+" · estilhaçou",b.player.id),D.metadata[V]=P,$=!0)}).catch(console.warn),$&&T&&b.broadcast.sendMessage(Ka,{n:pa,tok:A,mira:!0,el:"Terra",fase:"estilhaca",pontos:[T]},{destination:"ALL"}).catch(console.warn)}async function J(g,j){const A=o.criado;o.de=g,await I();const N=h()||null,T=(N?o.ids||[]:j).slice(0,64),$=Ui(A,{alvos:T,area:N});let E="",D=!1,P="",F=[];if(await b.scene.items.updateItems([g.id],L=>{const Z=L[0];if(!i(Z))return;const W=H(Z);let Ia;try{Ia=$.mudar(W)}catch(Ea){E=Ea.message;return}P=Ki(A,W),F=W.mana;const wa=P||$.texto;Object.keys(Ia).length?to(W,Ia,wa,b.player.id):W.hist=[{t:Date.now(),u:b.player.id,txt:wa,m:[]},...W.hist||[]].slice(0,15),Z.metadata[V]=W,D=!0}),!D)return k(E||"Sem permissão para usar este efeito.");try{A.k&&await b.broadcast.sendMessage(Ka,{criado:!0,tok:g.id,k:A.k,el:A.el,n:A.n,mana:F,alvos:T,area:N},{destination:"ALL"}),P&&b.notification.show(P)}catch{b.notification.show("Falha ao transmitir a animação. O custo já foi pago.","WARNING")}finally{await R()}}async function ca(g){if(!!o.custo!=!!g)return;if(!z())return k();const j=await f(o.de.id);if(!i(j))return R();if(q()){o.de=j;const aa=o.alvos.length;if(await I(),aa!==o.alvos.length||!z())return o.custo=null,k("Confira os alvos antes de confirmar.")}const A=o.alvos.map(aa=>aa.id);if(A.length){const aa=await b.scene.items.getItems([...new Set(A)]);if(o.n===la&&w(aa[0]))return o.alvos=[],o.custo=null,I("O ajudante ficou indisponível. Escolha outro token.");if(A.some(ga=>!aa.some(_=>_.id===ga&&r(_))))return o.custo=null,k("Alvo indisponível. Volte e selecione novamente.")}if(o.lamina)return X(j);if(o.prancha)return ea(j);if(o.criado)return J(j,A);const N=H(j),T=o.hab&&Ne(N).find(aa=>aa.id===o.hab),$=fi(o.n);if(!Tr(N,o.n)||$&&N.app&&!N.app.monstro&&T?.id!==$)return k("Escolha essa habilidade no app da Ficha e sincronize o token.");if(o.hab&&!T)return k("Esta habilidade não está mais disponível.");if(!Wf(N,o.n))return k("Habilidade indisponível na ficha.");const E=So(o.n)||{n:o.n,...yt[o.n]||js(N,T)};if(ci(N)&&/concentração/i.test(E.d||""))return k("Fúria impede concentração.");o.de=j;const D=o.pontos,P=h();if(o.n==="Kettō"&&(T?.id!=="ketto"||Rr(N)||A.length!==1||A[0]===j.id))return k("Kettō exige um Samurai consciente de nível 3 ou superior e um adversário.");const F=o.n==="Kettō"||o.n==="Segredo Viscoso"?0:yt[o.n]?1:o.r??(E.n==="Presa Jurada"?0:T&&Ni(N,T)||E.cont&&(Sr(N,E)||E.r)||0),L={id:no(),n:E.n,k:E.k,el:E.el,r:F,alvos:A,pontos:D,area:P,hab:o.hab};E.n==="Portal"&&o.lados?.length===2&&(L.lados=o.lados.slice(0,2)),(yt[o.n]||T&&Object.hasOwn(Ae,E.n))&&(L.dirigido=!0),E.n===Ma&&(L.laminas=3),c()&&(L.ferido=A[0],L.alvos=[A[1]]),(E.n==="Deteriorar Ferimento"||E.n===pa)&&(L.por=b.player.id),o.op&&(Object.assign(L,o.op),o.op.fase&&(L.el=o.op.fase==="Dia"?"Luz":"Trevas"),o.op.mana&&(L.el=o.op.mana)),o.m!=null&&(L[u()?"tamanho":"alcance"]=o.m);const Z=E.n==="Kettō"||(o.r!=null?F>0:E.cont||F>0),W=E.n===Q&&Z;W&&Object.assign(L,{cm:o.cm??Br(N),miniatura:!!A.length,espirito:A[0]});const Ia=E.n==="Passo Nebuloso",wa=E.n==="Troca de Portais",Ea=E.c==="Magia";if(Ea){o.saldo=Number(N.pm);const aa=ee(E,N,o.op);if(!g||g.referencia!==JSON.stringify(aa)||JSON.stringify(aa)!==JSON.stringify(o.custo))return o.custo=aa,k(g?"O foco ou a mana mudou. Confira o custo.":"")}if(Ea||Z||T||Ia||wa){let aa=!1,ga="",_=!1;const ya=e(),po=wa?[...new Set([j.id,...A])]:[j.id],pt=Ia||wa?await b.scene.items.getItems(Ra=>["CHARACTER","MOUNT"].includes(Ra.layer)||!!H(Ra)):[],wr=Ra=>{const Ha=Ra.find(oa=>oa.id===j.id);if(!i(Ha))return;const Ta=H(Ha),To={};if(Ea){const oa=Number(Ta.pm);o.saldo=oa;const va=ee(E,Ta,o.op),fa=JSON.stringify(va);if(g.referencia!==fa||fa!==JSON.stringify(o.custo)){o.custo=va,ga="O foco ou a mana mudou. Confira o custo.";return}const Oo=Lr(va,g.ajuste,g.manual);if(!Oo){ga="Confira o elemento e o ajuste.";return}if(!Number.isFinite(oa)||oa<Oo.final){ga="PM insuficientes para lançar a magia.";return}To.pm=oa-Oo.final}if(T){if(!Tr(Ta,E.n)||!Ne(Ta).some(fa=>fa.id===T.id))return;const oa=Ta.rec?.find(fa=>fa.hab===T.id),va=pi(E.n);if(!oa||oa.v<va)return;To.rec=Ta.rec.map(fa=>fa===oa?{...fa,v:fa.v-va,ajuste:(fa.ajuste||0)+1}:fa)}if(W){const oa=Ra.find(va=>va.id===L.espirito);if(L.miniatura&&(ga=w(oa),ga))return;Tl(oa,Ha,L,Ta)}if(Z){const oa=(Ta.efx||[]).filter(va=>va.n!==E.n||!L.dirigido&&!["Kettō","Presa Jurada",Ma,la].includes(E.n));To.efx=[...oa,L]}if(Ia||wa){_=!0;const oa=wa?A.map(ra=>Ra.find(Ca=>Ca.id===ra)):[Ha];if(oa.some(ra=>!r(ra)||ra.layer==="PROP"&&!H(ra)||a.papel()!=="GM"&&(ra.locked||!da(ra,H(ra),a.papel(),b.player.id)))){ga="Sem controle dos tokens. Peça ao mestre para realizar a ação.";return}const va=ta(Ha,ya),fa=oa.map(ra=>na(ra,ya)),Oo=wa?fa.slice().reverse():[{cx:D[0].x,cy:D[0].y}],zr=pt.filter(ra=>!oa.some(Ca=>Ca.id===ra.id)).map(ra=>ta(ra,ya)),Mr=[];for(const[ra,Ca]of oa.entries()){const Ar=fa[ra],kr=Oo[ra],jr={x:Ca.position.x+kr.cx-Ar.cx,y:Ca.position.y+kr.cy-Ar.cy},Wa=ta({...Ca,position:jr},ya),oe=wa?ta(Ca,ya):Wa,Nr=Oa=>Math.max(0,oe[Oa]-va[Oa]-va.n+1,va[Oa]-oe[Oa]-oe.n+1);if(Es(Nr("x"),Nr("y"))>(o.m??6)/1.5){ga="Fora do alcance de "+(o.m??6)+" m.";return}if(zr.some(Oa=>Oa.x<Wa.x+Wa.n&&Wa.x<Oa.x+Oa.n&&Oa.y<Wa.y+Wa.n&&Wa.y<Oa.y+Oa.n)){ga="Destino ocupado. Escolha outra casa.";return}zr.push(Wa),Mr.push(jr)}Ia&&(L.pontos=[{x:fa[0].cx,y:fa[0].cy},D[0]]),oa.forEach((ra,Ca)=>ra.position=Mr[Ca])}return(Ea||Z||T)&&(to(Ta,To,Ea?E.n+" · −"+(Ta.pm-To.pm)+" PM":E.n,b.player.id),Ha.metadata[V]=Ta),aa=!0,!0};if(W){const Ra=Lr(o.custo,g.ajuste,g.manual);if(!Ra||!Number.isFinite(o.saldo)||o.saldo<Ra.final)return k("Confira o gasto e o saldo de PM.");const Ha=await Pl(b,j,L,ya,wr);if(Ha&&!aa)return o.custo=null,o.pontos=[],o.alvos=[],I(ga||Ha)}else await b.scene.items.updateItems(po,Ra=>{wr(Ra)});if(!aa&&_&&(o.custo=null),!aa)return k(ga||"Sem usos disponíveis ou sem permissão. Cancele a seleção.")}try{await b.broadcast.sendMessage(Ka,{...L,tok:j.id,mira:!0},{destination:"ALL"})}catch{await b.notification.show("Falha ao transmitir a animação. Confira os usos antes de repetir.","WARNING")}finally{o?.n==="Segredo Viscoso"&&b.notification.show("Segredo Viscoso: 1d4 de PV temporários para cada aliado escolhido.");const aa=Ea&&qs(N,"Segredo Viscoso")&&(A.length>=2||P&&o.atingidos>=2);await R(),aa&&await U({n:"Segredo Viscoso",origem:j.id})}}t.onmessage=({data:g})=>n(async()=>{if(g.acao==="iniciar")return U(g);if(!(!o||o.id!==g.id)){if(o.custo)return g.acao==="pagar"?ca(g):g.acao==="voltar"?(o.custo=null,I()):g.acao==="sair"?R():k();if(o.pergunta)return g.acao==="atingiu"?Y(!!g.sim):g.acao==="sair"?Y(!1):k();if(g.acao==="opcao"&&l())return o.op=nr(o.n,g.op),I();if(g.acao==="cm"&&o.n===Q&&Fs(g.cm))return o.cm=g.cm,k();if(g.acao==="editar"&&m()){o.editando=!0;return}if(g.acao==="fechar")return o.editando=!1,k();if(g.acao==="ajustar"&&m())return o.editando=!1,g.r!==null&&(!Number.isInteger(g.r)||g.r<0||g.r>99999)?k("Duração inválida."):g.m!==null&&(!Number.isFinite(g.m)||g.m<=0||g.m>(u()?60:9999))?k("Alcance inválido."):(o.r=g.r,o.m=g.m&&u()?Math.max(1,Math.round(g.m/1.5))*1.5:g.m,wn.includes(o.n)&&(o.tipo=o.m?"alvo":"eu",o.m||(o.alvos=[])),I());if(g.acao==="escolher"){const j=await f(g.token);if(!r(j))return k("Token indisponível. Escolha outro.");const A=na(j,e());return K({target:j,pointerPosition:{x:A.cx,y:A.cy}})}if(g.acao==="sair")return R();if(g.acao==="ok")return ca();g.acao==="voltar"?(o.alvos.length?o.alvos.pop():o.pontos.length?(o.pontos.pop(),o.lados=(o.lados||[]).slice(0,o.pontos.length)):Cr(o.n)&&o.op?o.op=null:!o.hab&&!o.lamina&&!o.prancha&&!o.criado&&(o.de=null),await I()):k()}});let ua=!1;return b.scene.items.onChange(g=>{if(o?.custo){const A=g.find(D=>D.id===o.de.id);if(!i(A))return n(()=>R());if(o.n===la){o.de=A;const D=g.find(P=>P.id===o.alvos[0]?.id);if(w(D)){const P=o;return o.custo=null,o.alvos=[],n(()=>o===P&&I("O ajudante ficou indisponível. Escolha outro token."))}}const N=H(A),T=Number(N.pm),$=ee(So(o.n),N,o.op),E=JSON.stringify($)!==JSON.stringify(o.custo);(E||o.saldo!==T)&&(o.saldo=T,o.custo=$,k(E?"O foco ou a mana mudou. Confira o custo.":""));return}if(!o?.de||!o.resumo&&!q()||ua)return;ua=!0;const j=o;n(async()=>{if(ua=!1,o!==j||!o.de)return;const A=await f(o.de.id);if(!i(A))return R();o.de=A,await I()})}),b.scene.onReadyChange(()=>n(()=>R(!1))),b.tool.createMode({id:go,icons:[{icon:Mt("acao/area.svg"),label:"Confirmar conjuração",filter:{activeTools:[Lo]}}],cursors:[{cursor:"crosshair"}],onToolClick(g,j){return n(()=>K(j)),!1},onToolDragStart(g,j){if(!o?.de||o.n!=="Portal"||o.custo||!j.pointerPosition)return;const A=j.pointerPosition,N=e();o.arrasto={p:A,c:{x:(Math.floor(A.x/N)+.5)*N,y:(Math.floor(A.y/N)+.5)*N},i:o.pontos.length===2?0:o.pontos.length,lado:null}},onToolDragMove(g,j){const A=o?.arrasto;if(!A||!j.pointerPosition)return;const N=j.pointerPosition.x-A.p.x,T=j.pointerPosition.y-A.p.y,$=Math.hypot(N,T)>e()*.25?vn(N,T):null;if(String($)!==String(A.lado)){A.lado=$;const E=o;n(()=>o===E&&o.arrasto===A&&I())}},onToolDragEnd(g,j){const A=o?.arrasto;A&&(o.arrasto=null,n(()=>K({pointerPosition:A.p,lado:A.lado})))},onToolDragCancel(){o?.arrasto&&(o.arrasto=null,n(()=>o&&I()))},onDeactivate(){const g=o;n(()=>o===g&&R(!1))},onKeyDown(g,j){j.key==="Escape"&&n(()=>R()),j.key==="Enter"&&n(()=>o&&ca())}})}const dr=ka+`
uniform float lado;
uniform float prog;
uniform float budget;
uniform float angulo;
float risco(float2 p,float2 a,float2 b){
  float2 d=b-a;
  return length(p-a-d*sat(dot(p-a,d)/dot(d,d)));
}
float2 gira(float2 p,float a){
  return float2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));
}
float4 laje(float2 p,float pulso){
  float2 borda=abs(p-float2(.015*p.y,.016*p.x))-float2(.46,.98);
  float d=max(borda.x,borda.y);
  float fundo=max(borda.x,abs(p.y-.083)-.98);
  float a=1.-smoothstep(0.,.016,min(d,fundo));
  float veios=min(min(risco(p,float2(-.26,-.6),float2(0.,-.2)),risco(p,float2(0.,-.2),float2(-.08,.3))),
    min(risco(p,float2(-.08,.3),float2(.2,.72)),risco(p,float2(.24,-.78),float2(.1,-.3))));
  float face=floor(5.*sin(p.y*11.+p.x*3.+.42*sin(13.*p.x)))*.009;
  float2 cel=floor(float2(32.,46.)*p);
  float grao=.062*(fract(dot(cel,float2(.75488,.56984)))-.5);
  float3 cor=mix(float3(.42,.32,.21)+face+grao,float3(.23,.14,.105),smoothstep(-.03,.008,d));
  cor+=float3(.46,.33,.19)*(brilho(d,.017)+.56*brilho(d+.056,.012));
  cor+=float3(.51,.44,.32)*(brilho(veios,.013)+pulso*brilho(veios,.066));
  return float4(min(cor,float3(1.))*a,a);
}
float4 poeira(float2 p,float t){
  float v=sino(t)*(.41*brilho(length(p*float2(1.,1.92))-.26-.99*sai(t),.083)
    +.34*fio(p.y,.26)*fio(p.x,.94));
  return float4(.85,.62,.37,1.)*v;
}
half4 main(float2 coord){
  float2 p=(coord/lado-.5)*3.6;
  float t=prog;
`,Xf=dr+`
  float u=sai(fase(t,.06,.87));
  float4 placa=laje(p+float2(0.,u*2.12-2.12+.087*sino(t)),sino(t))*(1.-smoothstep(.94,1.05,p.y));
  float4 po=poeira(p-float2(0.,.92),t);
  float grao=particulas((p-float2(0.,.87))*float2(1.,1.43),fase(t,.08,.84),budget);
  po+=float4(.83,.61,.32,1.)*grao;
  return half4(placa*(1.-sat(po.a))+po);
}`,Yf=dr+`
  float2 q=gira(p,-angulo);
  float2 b=gira(p,-mod(angulo+1.570796,3.141593)*sino(t));
  float4 placa=laje(b,sino(t));
  float linhas=brilho(abs(q.y)-.34-.035*sin(13.*q.x-27.*t),.021);
  float4 po=float4(.92,.71,.44,1.)*sino(t)*smoothstep(-1.76,-.61,q.x)*step(q.x,0.)*(.68*linhas+.38*fio(q.y,.41));
  return half4((placa+po*(1.-placa.a))*(1.-smoothstep(.91,1.,t)));
}`,Zf=dr+`
  float u=sai(fase(t,.08,.94));
  float4 cor=poeira(p,t);
  // Oito blocos da própria placa, com os mesmos veios nos pontos de corte.
  for(int i=0;i<8;i++){
    float j=float(i);
    float2 centro=float2(mod(j,2.)*.46-.23,floor(j*.5)*.49-.735);
    float2 desloca=centro*float2(2.5,.49)*u+float2(.18*sin(7.*j)*u,.49*t*t-.38*sino(t));
    float2 q=gira(p-centro-desloca,u*(j-3.5)*.91)/(1.-.67*u);
    float borda=max(abs(q.x)-.23,abs(q.y)-.245);
    if(borda<.01){
      float4 bloco=laje(q+centro,1.-t);
      bloco.rgb+=float3(.48,.28,.09)*brilho(borda,.023)*bloco.a;
      cor=mix(cor,bloco,bloco.a);
    }
  }
  return half4(cor*(1.-smoothstep(.53,1.,t)));
}`;function Qf(a,t,e,o){const s=3.6*e,n=i=>({x:i.x-s/2,y:i.y-s/2}),r={lado:s,camada:"PROP",uni:{lado:s,angulo:0}};if(a.fase==="estilhaca")return o.length?[{...r,shader:Zf,position:n(o[0]),ms:940}]:[];if(a.fase==="voo"){if(o.length<2)return[];const[i,f]=o,l=f.x-i.x,u=f.y-i.y;return r.uni.angulo=Math.atan2(u,l),[{...r,shader:Yf,position:n(i),ms:710,mover(c,p){const d=p*(2-p);c.position=n({x:i.x+d*l,y:i.y+d*u})}}]}return[{...r,shader:Xf,tok:t.id,position:n(Ft(t,e)),ms:1200}]}const yo=Math.PI*2,Pa=a=>Math.min(1,Math.max(0,a)),ac=a=>Number.isFinite(a?.x)&&Number.isFinite(a?.y),Je=(a,t)=>{const e=na(a,t);return{x:e.cx,y:e.cy,r:e.r,id:a.id}},Gt=(a,t=!0)=>a.map(([e,o],s)=>[s?B.LINE:B.MOVE,e,o]).concat(t?[[B.CLOSE]]:[]),vt=(a,t,e,o=0,s=yo,n=e)=>Gt(Array.from({length:33},(r,i)=>{const f=o+(s-o)*i/32;return[a+e*Math.cos(f),t+n*Math.sin(f)]}),!1),Ua=(a,t,e,o,s)=>Gt(a.map(([n,r])=>[t+s*(n*Math.cos(o)-r*Math.sin(o)),e+s*(n*Math.sin(o)+r*Math.cos(o))])),oc=[[.58,0],[.23,-.106],[.26,-.032],[-.59,-.017],[-.74,0],[-.59,.017],[.26,.032],[.23,.106]],tc=[[.48,0],[.25,-.09],[.28,-.022],[-.31,-.022],[-.45,-.1],[-.56,-.08],[-.46,0],[-.56,.08],[-.45,.1],[-.31,.022],[.28,.022],[.25,.09]],pe=[[.3,0],[-.12,-.11],[-.21,.04],[-.08,.12]],es=[[.39,0],[.07,-.06],[.17,-.14],[-.1,-.12],[-.24,0],[-.1,.12],[.14,.14],[.08,.06]];function Mn(a,t,e,o){const s=Je(a,o),n=Array.isArray(t.pontos)?t.pontos.slice(0,2).filter(ac):[],r=Array.isArray(t.alvos)?t.alvos.map(d=>e.get(d)).filter(Boolean).map(d=>Je(d,o)):[],i=Va(t.n),f=(t.n==="Névoa Congelante"||i?.f==="cone"&&Object.hasOwn(ur,t.n))&&t.area?.f==="cone"&&t.area.o?.length===2&&Array.isArray(t.area.o)&&t.area.o.every(Number.isFinite)&&Number.isFinite(t.area.ang)&&{f:"cone",o:t.area.o,ang:t.area.ang,R:Math.max(1,Math.round((t.tamanho>0&&t.tamanho<=60?t.tamanho:i.t)/1.5))},l=Yn(t)||f||i&&(i.f==="reta"&&t.area&&t.area.f===i.f&&Number.isFinite(t.area.ang)&&Array.isArray(t.area.o)&&t.area.o.length===2&&t.area.o.every(Number.isFinite)?{f:i.f,R:Math.max(1,Math.round((t.tamanho>0&&t.tamanho<=60?t.tamanho:i.t)/1.5)),ang:t.area.ang,o:t.area.o,W:t.area.W,lado:t.area.lado}:Ke(t.n,a,n[0],o,t.tamanho,t));let u=[],c;if(l){if(l.f==="reta"&&i?.l&&(l.W=Math.max(1,Math.round(i.l/1.5))),u=Re(l),t.n==="Fissura II"&&l.f==="cone"){const[d,h]=l.o,m=([x,y])=>(x+.5-d)**2+(y+.5-h)**2;u.sort((x,y)=>m(x)-m(y))}u.length&&(c={x:o*(.5+u.reduce((d,h)=>d+h[0],0)/u.length),y:o*(.5+u.reduce((d,h)=>d+h[1],0)/u.length)})}const p=c?[c]:t.alvos?.length?r:ec(n,s);return{de:s,cel:u,destinos:p,area:l,pontos:n}}function ec(a,t){return a.length?a:[t]}const rc=`
uniform float time;
uniform vec2 size;
uniform float fase;
uniform float2 direcao;
uniform float aberta;
uniform float ramos;
half4 main(float2 coord){
  if(aberta<.5)return half4(0.);
  vec2 p=coord/size;
  float t=time*1.3+fase;
  float onda=sin(p.x*9.0+t)+cos(p.y*11.0+t+sin(p.x*8.0))+sin(p.x*15.0+p.y*17.0-t);
  float grao=pow(max(0.0,sin(45.0*p.x+t)*cos(39.0*p.y+2.0*t)),8.0);
  float a=0.32+0.065*onda+grao*0.38;
  vec3 cor=mix(vec3(0.38,0.22,0.10),vec3(1.0,0.82,0.52),0.5+onda*0.15);
  vec2 q=2.*p-1.;
  float x=dot(q,direcao);
  float y=dot(q,vec2(-direcao.y,direcao.x))+.107*sin(9.*x)+.055*sin(17.*x);
  float veio=1.-smoothstep(.035,.15,abs(y));
  float degrau=1.-smoothstep(.0,.24,abs(y-.15));
  if(ramos>.5){
    float ramo=abs(abs(y)-max(0.,.49+.53*x+.084*sin(12.*x)));
    veio=max(veio,1.-smoothstep(.012,.11,ramo));
    degrau=max(degrau,.78*(1.-smoothstep(0.,.12,abs(ramo-.13))));
  }
  cor=mix(cor,vec3(.19,.087,.043),.91*veio)+vec3(.38,.27,.14)*degrau;
  a=min(.94,a+.56*veio+.26*degrau);
  return half4(half3(min(cor,vec3(1.))*a),half(a));
}`,rs=a=>!Object.hasOwn(Sa,a.n)&&(a.k==="arma"||a.k==="dv-ignis"||a.k==="dv-tonitrus"||a.n===Qa||a.n===ao),ss=(a,t)=>Array.isArray(a.alvos)&&a.alvos[0]||t.id;function ns(a,t,e,o,s,n,r,i){if(!e.efx?.length||n.efxv===!1)return;const f=new Map;for(const l of e.efx)!l.criado&&rs(l)&&f.set(ss(l,t),l.id);for(const l of e.efx){if(!l.criado&&rs(l)&&f.get(ss(l,t))!==l.id)continue;const u=Mn(t,l,o,s),{de:c,cel:p,destinos:d,area:h}=u,[m,x]=Xa(l.el,e.mana),y=t.id+":conj:"+l.id;if(l.criado){const w=r.get(t.id)||0;r.set(t.id,w+1),Ie(a,{id:t.id},{mana:e.mana,efx:[l]},{cx:c.x,cy:c.y,r:c.r},n,w,y+":0");continue}if(lo(l.n)){bl(a,y,l,u,s,m);continue}if(He(l.n)){kl(a,y,l,u);continue}if(l.n===Q){i?.has(y)||Hl(a,y,l,u,s);continue}if(Object.hasOwn(Ro,l.n)){p.length&&a.push({id:y+":chao",x:0,y:0,tipo:"forma",cmd:Jo(p,s),cor:m,borda:x,bw:.016*s,opac:.16,z:.2,camada:"DRAWING"}),gf(a,y,l,u,s,o,i?.has(y));continue}if(Object.hasOwn(ja,l.n)){p.length&&a.push({id:y+":chao",x:0,y:0,tipo:"forma",cmd:Jo(p,s),cor:m,borda:x,bw:.016*s,opac:.16,z:.2,camada:"DRAWING"}),i?.has(y)||zf(a,y,l,u,s),l.n==="Portal"&&qn(l.lados)&&l.pontos?.length===2&&l.lados.forEach((w,M)=>a.push({id:y+":seta"+M,x:0,y:0,tipo:"forma",cmd:Ue(l.pontos[M],w,M===1,s),cor:M?"#e9b8ff":"#ffd98a",opac:.8,borda:"#1a0830",bw:s*.018,z:1.3}));continue}if(Object.hasOwn(Ht,l.n)){mf(a,y,l,d[0],s,p,h);continue}if(/^Fissura( I{1,2})?$/.test(l.n)){const w=(h?.ang||0)*Math.PI/180;for(const[M,[z,k]]of p.entries())a.push({fissura:y,atraso:Sa.Fissura[0]*(M+.52)/p.length,id:y+":poeira:"+z+","+k,x:z*s,y:k*s,w:s,tipo:"aura",sksl:"poeira",uni:[{name:"aberta",value:1},{name:"ramos",value:+(l.n==="Fissura II")},{name:"fase",value:z*1.7+k*2.3},{name:"direcao",value:{x:Math.cos(w),y:Math.sin(w)}}],z:.2,camada:"DRAWING"});continue}if(l.n===Qa){i?.has(y)||Gl(a,y,c,s);continue}if(l.n===ao){i?.has(y)||Ql(a,y,d[0],s);continue}if(Object.hasOwn(Sa,l.n)){if(l.n===la&&(!l.alvos?.[0]||mr(o.get(l.alvos[0]))))continue;i?.has(y)||Of(a,y,l,d[0],s);continue}if(p.length&&a.push({id:y+":chao",x:0,y:0,tipo:"forma",cmd:Jo(p,s),cor:m,borda:x,bw:.016*s,opac:.16,z:.2,camada:"DRAWING"}),l.n===Xt){p.length&&Jl(a,y,p,s,h);continue}if(l.n===pa)continue;const q=new Map(d.map(w=>[w.id||w.x+","+w.y,w]));let v=0;for(const w of q.values()){const M=w.id||w.x+","+w.y,z=r.get(M)||0;r.set(M,z+1);const k=w.r||(h?Math.max(.5,h.R*(h.f==="quadrado"?.45:.68)):.45)*s,O={cx:w.x,cy:w.y,r:k};if(l.n==="Passos Leves"){a.push({id:y+":pes",tok:w.id,tipo:"aura",sksl:"tornozelos",uni:[],x:w.x-1.5*k,y:w.y-1.5*k,w:k*3,z:1});continue}Ie(a,{id:w.id},{mana:e.mana,efx:[l]},O,n,z,y+":"+v++)}}}function sc(a,t,e,o,s,n,r,i,f){const[l,u]=i,c=Math.atan2(o.y-e.y,o.x-e.x),p=[],d=(x,y,q,v,w=.019,M=1)=>p.push({cmd:x,cor:y,preenchimento:q,borda:v,esp:w*s,op:M}),h=1-Pa((n-.74)/.26),m=Pa((n-.54)/.38);if(r.length&&d(Jo(r,s),l,.22,u,.015,h),/Absorção Sanguínea|Sede Carmesim|Deteriorar Ferimento/.test(a)){const x=a!=="Deteriorar Ferimento";for(let y=0;y<8;y++){const q=x?Pa((n-y*.036)*1.65):0,v=yo*y/8+q*4,w=s*(.36*(1-q)+.19*Math.sin(q*Math.PI)),M=o.x+(e.x-o.x)*q+w*Math.cos(v),z=o.y+(e.y-o.y)*q+w*Math.sin(v);d(Ua([[.21,0],[0,.075],[-.065,.045],[-.1,0],[-.065,-.05],[0,-.075]],M,z,x?c:v,s*.8),"#970c28",.94,"#ff7182",.015,h)}x&&d(vt(e.x,e.y,s*(.18+.48*m)),"#ff5161",.13,"#ffb7aa",.033,m*h)}else if(/Passos|Recuar|Rastrear/.test(a))for(let x=0;x<6;x++){const y=o.x+s*(x%2?.12:-.12),q=o.y+s*(.54-.18*x);d(Ua([[-.06,.14],[.05,.14],[.06,-.08],[.03,-.14],[-.04,-.14],[-.075,-.04]],y,q,x%2?.2:-.2,s),l,.8,u,.015,h*Pa(n*6-x*.72))}else if(/Flecha|Disparo|Tensionar|Cacos de Gelo/.test(a)){const x=/Gelo|Gélida/.test(a),y=/Sangue/.test(a),q=/Cacos/.test(a)?pe:tc,v=a==="Cacos de Gelo"?7:1;for(let w=0;w<v;w++){const M=Pa((n-.09-w*.043)/.48),z=(w-(v-1)/2)*s*.14*(1-M),k=e.x+(o.x-e.x)*M-z*Math.sin(c),O=e.y+(o.y-e.y)*M+z*Math.cos(c)-Math.sin(M*Math.PI)*s*.34;d(Ua(q,k,O,c,s),y?"#b41034":l,.97,x?"#dbffff":u,.024,M===1?h*.45:1)}}else if(/Elétric|Eletricidade/.test(a)){const x=Pa(n*1.85),y=r.length?2:1,q=Array.from({length:19},(v,w)=>{const M=w/18*x*y,z=s*.12*Math.sin(w*9.3+Math.floor(n*14))*Math.sin(w*Math.PI/18);return[e.x+(o.x-e.x)*M-z*Math.sin(c),e.y+(o.y-e.y)*M+z*Math.cos(c)]});d(Gt(q,!1),l,0,l,.115,h),d(Gt(q,!1),l,0,u,.036,h)}else if(a===Xt&&r.length>=2){const x=f.ang*Math.PI/180,y=Math.cos(x),q=Math.sin(x),v=s/Math.max(Math.abs(y),Math.abs(q)),w=(r[0][0]+r[1][0]+1)*s/2-y*v/2,M=(r[0][1]+r[1][1]+1)*s/2-q*v/2,z=r.length/2*v,k=R=>{const U=[[B.MOVE,...R[0]]];for(let K=1;K<R.length;K++){const X=R[K-2]||R[0],ea=R[K-1],Y=R[K],ia=R[K+1]||Y;U.push([B.CUBIC,ea[0]+(Y[0]-X[0])/6,ea[1]+(Y[1]-X[1])/6,Y[0]-(ia[0]-ea[0])/6,Y[1]-(ia[1]-ea[1])/6,...Y])}return U},O=Math.abs(y*q)>.49,I=(R,U)=>O?[w+y*R,M+q*R+U*.52]:[w+y*R-q*U,M+q*R+y*U];for(let R=0;R<3;R++){const U=Pa((n-.072*R)*1.78),K=Pa((n-.46-.035*R)*1.92),X=[],ea=[],Y=[];for(let J=0;J<=10;J++){const ca=J/10,ua=z*(K+(U-K)*ca),g=ua/s-3.65*n+.71*R,j=(R-1)*.59+.14*Math.sin(g*2.3)+.054*Math.sin(4*g+R),A=Math.sin(ca*Math.PI)*(.113+.055*Math.cos(g*3.1));X.push(I(ua,s*(j-A))),ea.push(I(ua,s*(j+A))),Y.push(I(ua,s*(j-.066-1.13*A)))}const ia=h*Pa(U*3)*(1-K);d([...k(X),...k(ea.slice().reverse()).slice(1),[B.CLOSE]],l,.76,"#a8efff",.009,.36*ia),d(k(ea),l,0,"#f0ffff",.025,.88*ia),d(k(Y),l,0,"#c3faff",.014,.72*ia)}}else if(r.length){const x=/cone|reta/.test(Va(a)?.f)?e:o,y=Math.max(...r.map(([v,w])=>Math.hypot((v+.5)*s-x.x,(w+.5)*s-x.y)),s),q=[];for(const[v,w]of r){const M=(v+.5)*s,z=(w+.5)*s,k=Pa((n-.42*Math.hypot(M-x.x,z-x.y)/y)*2),O=s*Math.sin(k*Math.PI);O<1||(/Flamejante|Ígnea/.test(a)?q.push(...Ua(es,M,z,-Math.PI/2+.35*Math.sin(n*20+v),O*1.4)):/Gélido|Congelante|Escorregadio/.test(a)?q.push(...Ua(pe,M,z-n*s*.18,n*5+v,O*1.4)):q.push(...vt(M,z,O*.32,0,yo,O*.19)))}d(q,l,.6,u,.022,h)}else{const x=Pa(n/.56),y=t==="cura"||t==="dv-aqua",q=e.x+(o.x-e.x)*x,v=e.y+(o.y-e.y)*x,M=/Sang|Carmesim|Ferimento/.test(a)?"#cf2147":l;if(t==="tele"||t==="invoca")for(let z=0;z<3;z++)d(vt(o.x,o.y,s*(.2+n*.47),z*yo/3+n*7,z*yo/3+n*7+1.85,s*.49),l,0,z===0?u:l,.05,h);else if(t==="escudo"||t==="dv-tharion")d(Ua([[-.39,-.29],[0,-.47],[.39,-.29],[.32,.19],[0,.53],[-.32,.19]],q,v,0,s),M,.45,u,.035,h);else if(y)for(let z=0;z<5;z++){const k=(n+z*.2)%1;d(Ua([[-1,-.3],[-.3,-.3],[-.3,-1],[.3,-1],[.3,-.3],[1,-.3],[1,.3],[.3,.3],[.3,1],[-.3,1],[-.3,.3],[-1,.3]],q+s*.38*Math.sin(z*5),v+s*(.5-k),0,s*.11),M,.9,u,.01,h*Math.sin(k*Math.PI))}else{const z=/Dobra|Magia|Aprimorar/.test(a)?6:t==="arma"?2:t==="transf"?5:4;for(let k=0;k<z;k++){const O=yo*(k/z+n*.74),I=s*(.13+.46*x);d(Ua(t==="arma"||/Ataque|Kiai|Golpe/.test(a)?oc:t==="fraco"?pe:es,q+I*Math.cos(O),v+I*Math.sin(O),O+(t==="fraco"?Math.PI:Math.PI/2),s*.64),M,.78,u,.016,h)}}}return d(vt(o.x,o.y,s*(.1+.77*m)),l,0,u,.045,h*m),p}async function rt(a,t,e,o,s,n,r){if(typeof t.n!="string"||!t.n||s.efxv===!1)return;Or(t.n)!==t.n&&(t={...t,n:Or(t.n)});const i=Mn(a,t,e,o),{de:f,destinos:l,cel:u,area:c}=i;if(!l.length)return;const p=Object.hasOwn(ur,t.n),d=Object.hasOwn(_s,t.n),h=Object.hasOwn(ja,t.n),m=Object.hasOwn(Ro,t.n);if(lo(t.n)||He(t.n)||t.n===Q||m||h||t.n===pa||p||d||Object.hasOwn(Sa,t.n)){const z=d?H(a)?.mana:null,k=lo(t.n)?wl(t,i,o,Xa(t.el,H(a)?.surto?.el||H(a)?.mana)[0],s.qual==="desempenho"):He(t.n)?Vs(t,i):t.n===Q?$l(t,i,o):m?bf(t,i,o):h?wf(t,i,o):t.n===pa?Qf(t,a,o,i.pontos):d?[Wl(t,f,l[0],o,z,Xa(t.el,z))]:p?af(t,l[0],o,u,c):Tf(t,f,l,o,u,c);if(!k.length)return;const O=k.map(I=>{const R=_a().id(no()).name(t.n).effectType("STANDALONE").blendMode("SRC_OVER").width(I.largura??I.lado).height(I.altura??I.lado).position(I.position).layer(I.camada||(c?"DRAWING":"ATTACHMENT")).locked(!0).disableHit(!0).sksl(I.shader).uniforms(Ge({prog:0,budget:10,...I.uni}));return I.tok&&R.attachedTo(I.tok).disableAttachmentBehavior(["SCALE","ROTATION","COPY","LOCKED"]),{item:R.build(),mover:I.mover,fase:I.fase,reserva:I.reserva}});if(O.length<=12||!lo(t.n))return $t(b.scene.local,O,k[0].ms,s.qual==="desempenho",n,r);for(let I=0;I<O.length&&!n?.aborted;I+=12)await $t(b.scene.local,O.slice(I,I+12),k[0].ms,s.qual==="desempenho",n,r);return}if(Object.hasOwn(Ht,t.n)){if(t.n==="Deteriorar Ferimento"&&!t.espinhos&&t.r>0)return;const[z,k]=Ht[t.n],O=t.ferido&&e.get(t.ferido),I=uf(t,f,l[0],o,u,c,O&&Je(O,o));if(!I)return;const R=_a().id(no()).name(t.n).effectType("STANDALONE").blendMode("SRC_OVER").width(I.lado).height(I.lado).position(I.position).layer(c?"DRAWING":"ATTACHMENT").locked(!0).disableHit(!0).sksl(k).uniforms(Ge({prog:0,budget:10,...I.uni})).build();return Ce(b.scene.local,R,t.encerrarAgua?640:z,s.qual==="desempenho",I.mover)}if(Object.hasOwn(Yr,t.n)){const[z,k]=Yr[t.n],O=l[0],I=t.n==="Passos Leves"||t.n==="Retorno"&&!t.mesmaOrigem?O:f,{position:R,uni:U,lado:K,mover:X}=Ul(t.n,I,O,o),ea=_a().id(no()).name(t.n).effectType("STANDALONE").blendMode("PLUS").width(K).height(K).position(R).layer("ATTACHMENT").locked(!0).disableHit(!0).sksl(k).uniforms(Object.entries(U).map(([Y,ia])=>({name:Y,value:ia}))).build();return Ce(b.scene.local,ea,z,s.qual==="desempenho",X,n,t.n==="Fissura no Ar")}const x=Xa(t.el,H(a)?.mana),y=z=>l.flatMap(k=>sc(t.n,t.k,f,k,o,z,u,x,c)),q=no(),v=z=>z.cmd.length?z.cmd:[[B.MOVE,0,0],[B.LINE,0,0]],w=y(.01).map((z,k)=>Io().id(q+":"+k).name(t.n).locked(!0).disableHit(!0).layer("ATTACHMENT").commands(v(z)).strokeColor(z.borda).strokeWidth(z.esp).strokeOpacity(z.op).fillColor(z.cor).fillOpacity(z.preenchimento*z.op).build()),M=w.map(z=>z.id);try{await b.scene.local.addItems(w);const z=performance.now();for(;performance.now()-z<1600;){const k=y((performance.now()-z)/1600);await b.scene.local.updateItems(M,O=>{for(const I of O){const R=k[Number(I.id.split(":").pop())];I.commands=v(R),I.style.strokeOpacity=R.op,I.style.fillOpacity=R.preenchimento*R.op}},!0),await new Promise(O=>setTimeout(O,s.qual==="desempenho"?115:40))}}finally{await b.scene.local.deleteItems(M)}}function nc(a){const t=new Map;for(const e of a){const o=e.metadata[V];for(const s of o.efx||[])if(!(!s.dirigido||!s.alvos?.length)){if(s.criado){const n=Ji(s.valores);if(!Object.keys(n).length&&!s.aura)continue;for(const r of new Set(s.alvos))t.has(r)||t.set(r,[]),t.get(r).push({id:e.id+":"+s.id,n:s.n,fonte:e.id+":criado:"+s.n,origem:e.id,r:s.r,criado:!0,anim:"off",valores:n,...s.aura?{aura:s.aura}:{}});continue}if(!(!Object.hasOwn(Ae,s.n)&&ke(s.n)!=="Segredo Viscoso")&&!(s.hab==="pal-divina"&&mi(o)))for(const n of new Set(s.alvos)){t.has(n)||t.set(n,[]);const r=e.id+":"+s.n;t.get(n).push({id:e.id+":"+s.id,n:s.n,fonte:r,origem:e.id,r:s.r,...s.k?{visual:{k:s.k,el:s.el}}:{},valores:Ae[s.n]||{pvt:Math.max(1,Math.min(4,+s.dado||1))}})}}}return t}function is(a,t=[]){const e=a.temporarios||[];if(!t.length&&!e.some(i=>i.origem))return null;const o=new Set(a.dispensados||[]),s=e.filter(i=>!i.origem);let n=a.pv;for(const i of t){if(o.has(i.id))continue;const f=e.find(l=>l.id===i.id);if(!i.criado&&(ke(i.n)==="Segredo Viscoso"||i.n==="Olhar do Campeão")){o.add(i.id);const{origem:l,...u}=i,c=s.findIndex(p=>p.fonte===i.fonte);c>=0&&s.splice(c,1),s.push(ke(i.n)==="Segredo Viscoso"?{...u,r:0}:{...u,r:1,fimTurno:!0})}else!f&&!i.criado&&i.n==="Cura Acelerada"&&(n=Math.min(a.pvm,n+1)),s.push(i)}const r={};return JSON.stringify(s)!==JSON.stringify(e)&&(r.temporarios=s),o.size!==(a.dispensados||[]).length&&(r.dispensados=[...o].slice(-80)),n!==a.pv&&(r.pv=n,r.morte=null),Object.keys(r).length?r:null}function ic(a,t,e){const o=nc(t),s=a.player.id;if(!o.size&&!t.some(i=>i.metadata[V].temporarios?.some(f=>f.origem)))return;const n=i=>da(i,i.metadata[V],e,s),r=t.filter(i=>n(i)&&is(i.metadata[V],o.get(i.id))).map(i=>i.id);if(r.length)return a.scene.items.updateItems(r,i=>{for(const f of i){const l=H(f);if(!l||!n(f))continue;const u=is(l,o.get(f.id));u&&(to(l,u,"Efeito recebido",""),f.metadata[V]=l)}})}const An=a=>`
uniform float2 size;
${a?"uniform float time;":""}
uniform float3 forma;  // raio médio com sinal do lado, meia espessura, meia abertura
uniform float3 paleta; // RGB de 24 bits de cada tinta
uniform float3 estilo; // filete, opacidade, pulsação
uniform float3 nivel;  // fração atual, fração de partida, força do rastro

float3 cor24(float rgb){
  float3 n=floor(float3(rgb)/float3(65536.,256.,1.));
  return (n-256.*floor(n/256.))/255.;
}
float corte(float2 p,float f,float aa){
  float a=forma.z*(1.-2.*f);
  return smoothstep(-aa,aa,p.y*cos(a)-p.x*sin(a));
}
half4 main(float2 coord){
  float2 p=float2(size.y*.5-(forma.x<0.?coord.x:size.x-coord.x),coord.y-size.y*.5);
  float d=length(p)-abs(forma.x);
  float b=estilo.x, aa=min(.58,b*.55);
  if(abs(d)>forma.y+1.5*b+aa)return half4(0.);
  float fim=p.x*sin(forma.z)-abs(p.y)*cos(forma.z);
  float dist=max(abs(d)-forma.y-b,-fim);
  if(dist>.5*b+aa)return half4(0.);
  float a=1.-smoothstep(.5*b-aa,.5*b+aa,dist);
  float ouro=smoothstep(-.5*b-aa,-.5*b+aa,dist);
  float3 base=cor24(paleta.y);
  float3 tinta=cor24(paleta.x);
  float3 metal=cor24(paleta.z);
  // Filete polido, fundo escuro e luz na face externa do esmalte.
  float h=d/max(.001,forma.y);
  tinta=tinta*(.94+.09*h)+float3(.16)*smoothstep(.42,.94,h);
  float3 cor=mix(base,metal,ouro);
  float op=mix(estilo.y*.80,.90,ouro);
  float corpo=1.-smoothstep(-aa,aa,max(abs(d)-forma.y,-fim));
  float cheio=nivel.x<=0.?0.:nivel.x>=1.?1.:corte(p,nivel.x,aa);
  float luz=1.;
${a?`  float ritmo=estilo.z;
  if(ritmo>0.)luz-=.12*ritmo*(1.+sin(time*6.2831853/(3.2-1.6*ritmo)));
`:""}  float alfa=cheio*corpo*estilo.y*luz;
  cor=mix(cor*op,min(tinta,float3(1.)),alfa);
  op+=alfa*(1.-op);
  if(nivel.z>0.){
    float perda=corpo*nivel.z*max(0.,corte(p,nivel.y,aa)-cheio);
    cor=mix(cor,float3(1.,.945,.878),perda);
    op+=perda*(1.-op);
  }
  return half4(half3(cor*a),half(op*a));
}`,lc=An(!0),fc=An(!1),kn=a=>a.ritmo>0?lc:fc,cc=`
uniform float2 size;
uniform float3 ouro;
half4 main(float2 coord){
  float2 p=(coord/size-.5)*2.;
  float x=abs(p.x),y=p.y;
  float aa=clamp(.95/size.x,.01,.07);
  float base=max(0.,y+.04);
  float d=max(max(x-.88,-y-.91+.32*x),max(y+.53*x-.95,x+base*base*1.21-.88));
  float a=1.-smoothstep(-aa,aa,d);
  if(a<=0.)return half4(0.);
  float l=clamp(.53-.42*p.x-.51*y,.0,1.);
  float3 metal=mix(ouro*.46,mix(ouro,float3(1.,.99,.84),.56),l);
  float3 esmalte=mix(float3(.025,.039,.082),float3(.14,.235,.31),l);
  esmalte+=float3(.035,.035,.045)*(1.-smoothstep(.0,.07,abs(y+.61-.29*x)));
  float3 cor=mix(esmalte,metal,smoothstep(-.164-aa,-.164+aa,d));
  cor=mix(cor,float3(.07,.043,.056),smoothstep(-.05-aa,-.05+aa,d));
  float joia=min(x+abs(y-.65)*.78,x+abs(y+.706)*1.26);
  cor=mix(cor,ouro,1.-smoothstep(.083-aa,.083+aa,joia));
  return half4(half3(cor*a),half(a));
}`,Xo=(a,t,e)=>({x:a,y:t,z:e}),It=a=>parseInt(a.slice(1),16),jn=(a,t=a,e=0)=>({name:"nivel",value:Xo(a,t,e)});function uc(a,t=a.fr){const e=a.rb+2*a.bw+.6,o=a.arco*Math.PI/360,s=e-Math.max(0,(a.ra-2*a.bw)*Math.cos(o)-a.bw-1),n=a.lado==="esq";return{x:a.x+(n?-e:e-s),y:a.y-e,w:s,h:2*e,uni:[{name:"forma",value:Xo((n?-1:1)*(a.ra+a.rb)*.5,(a.rb-a.ra)*.5,o)},{name:"paleta",value:Xo(It(a.cor),It(a.trilho),It(a.borda))},{name:"estilo",value:Xo(a.bw,a.opac,a.ritmo)},jn(t)]}}function pc(a){const t=It(a.borda),e=a.s*2.62;return{x:a.x-e/2,y:a.y+a.rm-e/2,w:e,h:e,uni:[{name:"ouro",value:Xo((t>>16)/255,(t>>8&255)/255,(t&255)/255)}]}}const mc=(a,t,e)=>[e?B.LINE:B.MOVE,a,t],dc=a=>a.concat([[B.CLOSE]]),_e=(a,t,e,o=28)=>dc(Array.from({length:o},(s,n)=>{const[r,i]=_t(a,n*360/o);return mc(t+r,e+i,n)}));function ls(a,t,e,o,s,n,r){const i=(e.cond||[]).filter(h=>r||!h.s);if(!i.length)return;const f=o.r,l={tok:t.id,x:o.cx,y:o.cy};if(n.efx){const m=["morrendo","inconsciente","envenenado","sangramento","amedrontado","confuso","contido","agarrado"].find(x=>i.some(y=>y.id===x));m&&a.push({...l,id:`${t.id}:efx`,tipo:"forma",cmd:At(f*.97,f*1.05,0,360,72),cor:re(m).cor,borda:re(m).cor,bw:0,opac:.5,z:0,pulsa:m==="morrendo"})}if(!n.conds)return;const u=f*.15*n.texto,c=s+u*1.25,p=2.25*u/c*180/Math.PI,d=Math.max(1,Math.floor(200/p));i.forEach((h,m)=>{const x=Math.floor(m/d),y=m%d,q=c+x*u*2.3,v=y===0?0:(y%2?1:-1)*Math.ceil(y/2),w=270+v*p*(c/q),[M,z]=_t(q,w),k=re(h.id);a.push({...l,id:`${t.id}:k${h.id}:i`,tipo:"img",url:`cond/${h.id}.png`,px:M,py:z,tam:u*2,z:7,opac:h.s?.6:1});const O=(I,R,U,K,X)=>{a.push({...l,id:`${t.id}:k${h.id}:${I}e`,tipo:"forma",cmd:_e(u*.46,M+U,z+K,16),cor:X,borda:"#1a0a05",bw:Math.max(1,f*.012),opac:1,z:8}),a.push({...l,id:`${t.id}:k${h.id}:${I}n`,tipo:"texto",txt:R,fs:u*.62,lado:"c",px:M+U,py:z+K,cor:"#ffffff",z:9})};h.r>0&&O("r",String(h.r),u*.72,u*.72,"#1f2a44"),k.v&&h.v>0&&O("v",String(h.v),-u*.72,u*.72,k.cor)})}function hc(a,t,e,o,s,n){const r=n.cx-s.cx,i=n.cy-s.cy,f=Math.hypot(r,i)||1,l=r/f,u=i/f,c=s.cx+l*s.r*1.02,p=s.cy+u*s.r*1.02,d=n.cx-l*n.r*1.02,h=n.cy-u*n.r*1.02,m=Math.hypot(d-c,h-p),x=Math.max(1.5,s.r*.035),y={tok:null,x:0,y:0};if(!(m<=x*2)){if(e==="agarrao"){const q=s.r*.2,v=Math.max(2,Math.round(m/q)),w=[];for(let M=0;M<v;M++){const z=(M+.5)/v,k=c+(d-c)*z,O=p+(h-p)*z,I=Math.atan2(u,l)*180/Math.PI,R=m/v*.62,U=M%2?x*1.1:x*2.4;for(let K=0;K<=16;K++){const X=K*22.5*Math.PI/180,ea=Math.cos(X)*R,Y=Math.sin(X)*U,ia=I*Math.PI/180;w.push([K?B.LINE:B.MOVE,k+ea*Math.cos(ia)-Y*Math.sin(ia),O+ea*Math.sin(ia)+Y*Math.cos(ia)])}}a.push({...y,id:t+":l",tipo:"linha",cmd:w,cor:o,w:x*.8,dash:[],z:10})}else if(e==="concentracao"){const q=Math.max(8,Math.round(m/(s.r*.08))),v=s.r*.08,w=s.r*.5,M=[];for(let z=0;z<=q;z++){const k=z/q,O=Math.sin(k*m/w*Math.PI*2)*v;M.push([z?B.LINE:B.MOVE,c+(d-c)*k-u*O,p+(h-p)*k+l*O])}a.push({...y,id:t+":l",tipo:"linha",cmd:M,cor:o,w:x,dash:[],z:10}),a.push({...y,id:t+":a",tipo:"forma",cmd:_e(x*2.2,c,p,12),cor:o,borda:o,bw:0,opac:.95,z:10}),a.push({...y,id:t+":b",tipo:"forma",cmd:_e(x*2.2,d,h,12),cor:o,borda:o,bw:0,opac:.95,z:10})}}}function xc(a,{vinc:t,tokens:e,dpi:o,papel:s}){const n=new Map(e.map(i=>[i.id,i])),r=i=>i&&(i.visible||s==="GM");for(const i of t||[]){const f=n.get(i.de),l=Zn(i.tipo);if(!r(f)||l.id!==i.tipo)continue;const u=na(f,o);for(const c of i.para||[]){const p=n.get(c);c!==i.de&&r(p)&&hc(a,`V${i.id}>${c}`,i.tipo,l.cor,u,na(p,o))}}}const ma=new Map;let me="",de,$o=0,Do=!1,he=!1;const Xe=a=>JSON.stringify([a?.uid,a?.fid,a?.por]),hr=(a,t=Eo()?.uid)=>a?.app?.fid&&a.app.uid&&a.app.uid===t&&(!a.app.por||a.app.por===b.player.id),xr=(a,t)=>hr(a)&&Xe(a.app)===t.chave;function br(a){if(me===a)return;me=a,de?.(),de=null,Do=!1;const t=++$o;if(!a||!Eo()?.live)return;const e=()=>{t===$o&&(Do=!1,setTimeout(()=>{t===$o&&!Do&&(me="",br(a))},3e4))};Xi(a,o=>{t===$o&&(Do=!0,Nn(o,a).catch(e))},e).then(o=>{t===$o?de=o:o()}).catch(e)}async function gr(a,t,e,o=!1){ma.get(a)!==t||t.timer||t.gravando||await b.scene.items.updateItems([a],s=>s.forEach(n=>{const r=H(n);if(ma.get(a)!==t||!xr(r,t)||t.timer||t.gravando||Lt(r)!==t.base)return;const i=e.atualizado||0;i<(r.app.at||0)||!o&&i===r.app.at||(Object.assign(r,Ts(e,r)),r.app.sinc=Date.now(),t.base=t.ultima=Lt(r),t.at=r.app.at,n.metadata[V]=r)}))}async function Nn(a,t,e){if(Eo()?.uid!==t||!await b.scene.isReady())return;const o=new Map(Yi(a).map(s=>[s.id,s]));for(const[s,n]of ma){if(e&&s!==e)continue;const r=o.get(n.fid);if(r&&n.incompleta&&(r.atualizado||0)===n.at&&(await b.scene.items.updateItems([s],i=>{var l;const f=i[0]?.metadata?.[V];if(xr(f,n)&&f.app.at===n.at&&(Array.isArray(f.app.foco)||(f.app.foco=xi(r.foco)),(l=f.app).dados??(l.dados=bi(r)),!Array.isArray(f.app.posturasSamurai)&&/Samurai/i.test(f.app.cls))){f.app.posturasSamurai=gi(r).posturasSamurai;const u=Ts(r).rec.filter(c=>["ketto","kamae"].includes(c.hab)&&!f.rec?.some(p=>p.hab===c.hab));u.length&&(f.rec=[...f.rec||[],...u])}}),n.incompleta=!1),!(!r||!e&&(r.atualizado||0)<=(n.at||0))){if(n.gravando||n.timer){(!n.pendente||r.atualizado>=n.pendente.atualizado)&&(n.pendente=r);continue}await gr(s,n,r,!!e)}}}async function bc(a,t){if(t.timer=null,t.gravando||ma.get(a)!==t)return;t.gravando=!0;let e=!1;try{const[o]=await b.scene.items.getItems([a]),s=H(o);if(!xr(s,t)||ma.get(a)!==t)return;const n=Lt(s);if(t.base===n)return;const r=await Zi(t.fid,i=>{if(ma.get(a)!==t)throw Error("O vínculo mudou.");return Qi(i,s,t.base)},s.app.uid);if(ma.get(a)!==t)return;t.base=n,t.gravando=!1,t.ultima!==n?Et(a,t):await gr(a,t,r,!0)}catch{e=!0,ma.get(a)===t&&Et(a,t,5e3)}finally{t.gravando=!1,ma.get(a)===t&&!e&&t.ultima!==t.base&&!t.timer&&Et(a,t),In(a,t)}}function In(a,t){if(!t.pendente||t.timer||t.gravando||ma.get(a)!==t)return;const e=t.pendente;t.pendente=null,e.atualizado>t.at&&gr(a,t,e).catch(()=>Yo())}function Et(a,t,e=450){clearTimeout(t.timer),t.timer=setTimeout(()=>bc(a,t),e)}function Wt(a){const t=new Set;let e=!1;const o=a.some(s=>s.metadata?.[V]?.app?.fid)&&Eo()?.uid||"";for(const s of a){if(!hr(s.metadata?.[V],o))continue;const n=H(s);t.add(s.id);const r=Lt(n),i=ma.get(s.id);!i||Xe(n.app)!==i.chave||n.app.at!==i.at?(clearTimeout(i?.timer),ma.set(s.id,{chave:Xe(n.app),fid:n.app.fid,base:r,ultima:r,at:n.app.at,incompleta:!Array.isArray(n.app.foco)||!n.app.dados||/Samurai/i.test(n.app.cls)&&!Array.isArray(n.app.posturasSamurai)}),e=!0):r!==i.ultima&&(i.ultima=r,clearTimeout(i.timer),i.timer=null,!i.gravando&&r!==i.base?Et(s.id,i):In(s.id,i))}for(const[s,n]of ma)t.has(s)||(clearTimeout(n.timer),ma.delete(s));br(t.size?o:""),e&&Yo()}async function Yo(a){if(!(!ma.size||he&&!a)){he=!0;try{const{B:t,uid:e}=await _i();await Nn(t,e,a)}catch{}finally{he=!1}}}async function xe(){if(!await b.scene.isReady())return Wt([]);Wt(await b.scene.items.getItems(a=>!!a.metadata?.[V]))}function gc(){b.scene.onReadyChange(a=>a?xe():Wt([])),b.broadcast.onMessage(di,async({data:a,connectionId:t})=>{const e=a?.tok;if(!e||!ma.has(e))return;const o=t===await b.player.getConnectionId()?{id:b.player.id,role:await b.player.getRole()}:(await b.party.getPlayers()).find(n=>n.connectionId===t);if(!o)return;const[s]=await b.scene.items.getItems([e]);hr(H(s))&&hi(s,o.role,o.id,o.id===b.player.id?Eo()?.uid:null)&&await Yo(e)}),addEventListener("storage",a=>{a.key==="ai-obr:conta"&&(br(""),xe())}),addEventListener("online",()=>Yo()),setInterval(()=>{Do||Yo()},1e4),xe()}const yc=12e4;let jo="PLAYER",Bt="",Ye=St(null),No=null,yr=null,st=!1,ha="",be=null,so=0,Fo="",Rt=0,Ze=null,fs=Promise.resolve();function vc(a,t,e,o,s){const n=e==="GM",r=new Map(t.map(l=>[l.id,l])),i=a.lista[a.vez],f=a.lista.filter(l=>!l.tok||r.has(l.tok)).filter(l=>n||!l.tok||r.get(l.tok).visible).map(l=>{const u=r.get(l.tok),c=u&&H(u),p=!!(u&&c&&da(u,c,e,o)),d=p&&!n,h={id:l.id,n:String(u&&u.name||l.n).slice(0,60),v:l.v??null};if((n||d)&&l.txt&&(h.txt=l.txt),(d||n&&c&&c.jog?.includes(o))&&(h.meu=1),n||d){const y=c?.app?.fid||l.fid;y&&(h.fid=y)}u&&!u.visible&&(h.oc=1),u&&u.type==="IMAGE"&&u.image?.url&&(h.img=u.image.url,(/^video\//.test(u.image.mime||"")||/\.(webm|mp4)(\?|$)/i.test(u.image.url))&&(h.vid=1));const m=Number(c?.pvm)||0,x=c?d?"tudo":Aa(u,c,e,s):"nada";return m>0&&x!=="nada"&&(h.fr=Math.max(0,Math.min(1,Math.round((Number(c.pv)||0)/m*100)/100)),x==="tudo"&&(h.pv=Number(c.pv)||0,h.pvm=m)),n&&c&&Aa(u,c,"PLAYER",s)!=="nada"&&(h.pub=1),h});return{papel:n?"GM":"PLAYER",rod:a.rod,vez:i?f.findIndex(l=>l.id===i.id):0,on:!!a.on,lista:f}}async function Qe(a){Rt=0;const t=ha;if(!t||!st||!No)return;const e=so,o=yr||await b.scene.items.getItems(Oe);if(e!==so)return;const s=JSON.stringify({...vc(No,o.filter(Oe),jo,Bt,Ye),rid:b.room.id,...Ze?{resp:Ze}:{}});if(!(s===Fo&&!a)){Fo=s;try{await Te(t,{...JSON.parse(s),at:Date.now()})}catch{Fo===s&&(Fo=""),Ja(8e3)}}}let cs=0;const Ja=(a=500)=>{const t=Date.now()+a;Rt&&cs<=t||(clearTimeout(Rt),cs=t,Rt=setTimeout(Qe,a))};async function qc(){const a=ha;if(!(!a||!st))for(const t of await ol(a,b.room.id)){let e=!1;try{let o=null;if(t.op==="entra"&&t.fid){const s=(await b.scene.items.getItems(Oe)).filter(n=>H(n)?.app?.fid===t.fid);o=(s.find(n=>da(n,H(n),jo,Bt))||s[0])?.id||null}e=await el(t.op,{id:t.id,v:t.v,tok:o,n:t.n,b:t.b,fid:o?"":t.fid,papel:jo,eu:Bt})}catch(o){console.warn("[Iniciativa no app]",o)}Ze={cid:t.cid,ok:e?1:0,...e?{}:{m:t.op==="entra"?"Nenhum token seu nesta cena está vinculado a esta ficha.":"O mapa não deixou: só o mestre ou quem controla o token pode."}},Ja(50)}}function Go(){const a=Eo(),t=st&&a?.live?a.uid:"";if(t===ha)return;const e=++so;ha=t,Fo="",be?.(),be=null,t&&(al(t,()=>{fs=fs.then(()=>e===so&&qc()).catch(o=>console.warn("[Iniciativa no app]",o))},()=>{e===so&&setTimeout(()=>{e===so&&(ha="",Go())},3e4)}).then(o=>{e===so?be=o:o()}).catch(()=>{}),Ja(50))}function wc(a){yr=a,ha&&No?.lista.length&&Ja()}async function zc(){jo=await b.player.getRole(),Bt=await b.player.getId(),Ye=St(await b.room.getMetadata());const a=async t=>{st=t,yr=null,t?(No=$r(await b.scene.getMetadata()),Go(),Ja()):(ha&&Te(ha,{at:Date.now(),rid:b.room.id,saiu:1,lista:[]}).catch(()=>{}),Go())};b.scene.onReadyChange(a),b.scene.onMetadataChange(t=>{const e=$r(t);JSON.stringify(e)!==JSON.stringify(No)&&(No=e,ha&&Ja(120))}),b.room.onMetadataChange(t=>{Ye=St(t),ha&&Ja()}),b.player.onChange(t=>{t.role!==jo&&(jo=t.role,ha&&Ja())}),addEventListener("storage",t=>{t.key==="ai-obr:conta"&&Go()}),addEventListener("online",()=>ha&&Qe(!0)),addEventListener("pagehide",()=>{ha&&st&&Te(ha,{at:Date.now(),rid:b.room.id,saiu:1,lista:[]}).catch(()=>{})}),setInterval(()=>{Go(),ha&&Qe(!0)},yc),await b.scene.isReady()&&a(!0)}const Mc=`
uniform float time;
uniform float2 size;
uniform float k;
uniform float3 ca;
uniform float3 cb;
uniform float prog;
uniform float rin;
uniform float opac;
float sat(float x){return clamp(x,0.,1.);}
float fase(float t,float a,float b){return sat((t-a)/(b-a));}
float sai(float v){return 1.-(1.-v)*(1.-v)*(1.-v);}
float sino(float x){return sin(3.14159265*sat(x));}
float brl(float d,float w){float q=d/w;return 1./(1.+q*q);}
float claro(float d,float w){float q=d/w;q=1./(1.+q*q);return q*q*q;}
float lin(float x,float w){return 1.-smoothstep(w*.35,w,abs(x));}
float len(float x,float w){return 1.-smoothstep(0.,w,abs(x));}
float hx(float x){return fract(sin(x*74.7+5.5)*415.03);}
float h2(float2 p){p=fract(p*float2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rui(float2 p){
  float2 i=floor(p);float2 f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+float2(1.,0.)),f.x),mix(h2(i+float2(0.,1.)),h2(i+float2(1.,1.)),f.x),f.y);
}
float2 gir(float2 p,float g){float c=cos(g);float s=sin(g);return float2(p.x*c-p.y*s,p.y*c+p.x*s);}
float fbm(float2 p){return .62*rui(p)+.38*rui(float2(p.x*1.66-p.y*1.17,p.x*1.17+p.y*1.66)+7.1);}
float r1(float x){float i=floor(x);float f=x-i;return mix(hx(i),hx(i+1.),f*f*(3.-2.*f));}
float setor(float g,float n){return mod(g+3.14159265/n,6.2831853/n)-3.14159265/n;}
float seg(float2 p,float2 a,float2 b){float2 d=b-a;return length(p-a-d*sat(dot(p-a,d)/dot(d,d)));}
float fbmA(float a,float f,float y){return fbm(float2(cos(a),sin(a))*f+float2(y,20.-y));}
// raio em ziguezague ao longo de y, de y0 a y1: distância real até os trechos vizinhos
float vert(float v,float z,float y0,float y1){return (1.5*(r1(v*1.3+z*3.7)-.5)+.42*(hx(floor(v*9.+.5)+z*1.7)-.5))*smoothstep(0.,.45,v-y0)*smoothstep(0.,.5,y1-v);}
float fioR(float2 p,float h,float z,float amp,float y0,float y1){
  float i0=floor(p.y/h);float d=9.;
  float v=clamp((i0-1.)*h,y0,y1);float2 o=float2(amp*vert(v,z,y0,y1),v);
  for(int i=0;i<3;i++){
    v=clamp((i0+float(i))*h,y0,y1);float2 q=float2(amp*vert(v,z,y0,y1),v);
    if(q.y>o.y+.0001)d=min(d,seg(p,o,q));
    o=q;
  }
  return d;
}
float anelR(float a,float z){float2 c=float2(cos(a),sin(a));return .95*(rui(c*2.6+z*3.1+20.)-.5)+.42*(rui(c*9.+z*1.7+40.)-.5);}
float2 solido(float d,float tom){return float2(1.-smoothstep(.02,.055,d),sat(tom)*(1.-smoothstep(-.02,.03,d)));}
float brasas(float2 p,float u,float alc,float sem){
  if(u<=0.||u>=1.)return 0.;
  float g=atan(p.y,p.x)+sem;float id=floor(g*1.75070);
  float d=g-(id+.5+.5*(hx(id+sem)-.5))*.571199;float r=length(p);
  float2 q=float2(r*cos(d)-sai(u)*alc*(.5+.5*hx(mod(id,11.)+sem+3.)),r*sin(d));
  float w=.17*(1.-u)+.03;
  return (1.-smoothstep(.35,1.,(abs(q.x)*.55+abs(q.y)*3.4)/w))*sino(.25+.75*u);
}
float2 espada(float2 q){
  float lam=max(abs(q.x)+max(0.,-1.08-q.y)*.4-.165,max(-1.5-q.y,q.y-.5));
  float gua=max(abs(q.x)-.44,abs(q.y-.56+.3*q.x*q.x)-.07);
  float cab=max(abs(q.x)-.062,abs(q.y-.84)-.25);
  float pom=length(q-float2(0.,1.13))-.105;
  float d=min(min(lam,gua),min(cab,pom));
  float tom=q.x<0.?.88:.5;
  tom+=.3*lin(abs(q.x)-.135,.04)-.42*lin(q.x,.045)*step(-1.05,q.y)+.12*sin(q.y*9.);
  if(lam>.0)tom=gua<cab&&gua<pom?.62+.3*lin(q.y-.52+.3*q.x*q.x,.04):cab<pom?.22+.22*step(.5,fract(q.y*13.+q.x*4.)):.55+.4*len(length(q-float2(-.03,1.1)),.08);
  return solido(d,tom);
}
float2 prisma(float2 q,float L,float w){
  float y=q.y/w;
  float d=max(abs(q.y)-w*(.72+.28*sat(q.x/L*2.)),max(-q.x,q.x-L+w*1.7*abs(y+.22)));
  float tom=y<-.28?.9:y<.36?.56:.3;
  tom+=.22*(q.x/L-.45)+.3*lin(y+.28,.13)+.22*lin(y-.36,.1)-.12*step(.5,fract(q.x*2.3+y*.4));
  return solido(d,tom);
}
float divisas(float2 q){
  float v=q.y-.65*abs(q.x);
  return max(abs(q.x)-.68,min(abs(v+.62),min(abs(v+.17),abs(v-.28)))-.105);
}
float3 tinta(float x){
  x=sat(x);
  float3 c=mix(ca*.13,ca,smoothstep(0.,.42,x));
  c=mix(c,cb,smoothstep(.38,.78,x));
  return mix(c,float3(1.),.85*smoothstep(.74,1.,x));
}
float3 chama(float H,float N){
  H=max(0.,H-.05);N=max(0.,N-.035);
  float3 c=ca*H+cb*(.75*max(0.,H-.62)+max(0.,N))+float3(1.)*(.55*max(0.,N-.35)+.3*max(0.,H-1.5));
  return 1.-exp(-1.55*c);
}
`,Qt={cura:`
  float ab=cont?1.:sai(fase(pr,0.,.3));
  for(int i=0;i<2;i++){
    float o=float(i)*3.1416;float g=p.y*2.5+t*3.6+o;
    float jan=(1.-smoothstep(1.05,1.6,abs(p.y)))*smoothstep(1.5-3.2*ab,1.9-3.2*ab,p.y+.4*step(1.,ab));
    float fr=.5+.5*cos(g);
    float d=p.x-1.12*sin(g);
    H+=jan*(.2+.8*fr)*(.85*brl(d,.075)+.35*brl(d,.2));N+=jan*fr*.9*brl(d,.028);
  }
  float2 z=(p-float2(0.,1.12))*float2(1.,2.9);float ch=length(z);
  float on=cont?fract(t*.55):fract(pr*1.9);
  H+=.8*brl(ch-1.45*on,.11)*(1.-on)+.55*brl(ch-1.2*ab,.05);N+=.5*brl(ch-1.2*ab,.022);
  for(int i=0;i<6;i++){
    float n=float(i);float f=fract((cont?t*.42:pr*1.35)+n*.381);
    float2 q=p-float2(1.02*sin(n*2.4+.5)+.1*sin(f*7.+n),1.3-2.6*f);
    float w=(.17+.11*hx(n+3.))*(.65+.35*sino(f*1.6));
    float2 u=abs(q);float d=min(max(u.x-w*.34,u.y-w),max(u.x-w,u.y-w*.34));
    float vis=smoothstep(0.,.13,f)*(1.-smoothstep(.72,1.,f));
    float2 x=solido(d,.62-1.1*q.y-.5*q.x+.35*lin(d+.03,.035))*float2(vis,1.);
    m=mix(m,x.y,x.x);A=max(A,x.x);H+=.5*vis*brl(max(d,0.),.07);
    float2 e=abs(q-float2(w*1.2,-w*1.1));N+=vis*.9*max(0.,1.-(e.x+e.y+16.*e.x*e.y)/.13);
  }`,escudo:`
  float ab=cont?1.:sai(fase(pr,0.,.24));float esc=cont?1.:1.75-.75*ab;
  float2 q=p/(1.34*esc);
  float w=.8*sqrt(sat(1.-pow(max(0.,q.y+.12)/1.18,2.)))+.05*smoothstep(-.35,-.8,q.y);
  float topo=-.8-.1*cos(q.x*3.9);
  float d=max(max((abs(q.x)-w)*.86,topo-q.y),q.y-1.03);
  float2 h=q*4.3;float2 e2=float2(1.73205,1.);
  float2 h1=(fract(h/e2)-.5)*e2;float2 h3=(fract(h/e2+.5)-.5)*e2;
  float2 ce=abs(dot(h1,h1)<dot(h3,h3)?h1:h3);float fav=max(ce.y,dot(ce,float2(.866,.5)));
  float bri=len(q.x+q.y*.5-(cont?3.4*fract(t*.32)-1.7:3.7*fase(pr,.2,.75)-1.8),.3);
  float dentro=1.-smoothstep(-.14,-.11,d);
  float lado=q.x<0.?.1:-.06;
  float2 x=solido(d,.5+lado*2.2+.5*lin(d+.1,.03)+.32*lin(d+.03,.03)-.25*q.y);
  float ros=length(q-float2(0.,-.02));float gema=abs(q.x)*1.5+abs(q.y+.02);
  float tomF=.24+lado+.2*len(ros,.8)+.34*lin(fav-.49,.06)*(.35+bri)+.5*bri;
  float cruz=min(abs(q.x)-.045,abs(q.y+.02)-.045);
  tomF=mix(tomF,.66+lado*2.,1.-smoothstep(0.,.02,cruz));
  tomF=mix(tomF,.6+.4*step(q.x*1.2,-q.y)+.2*bri,1.-smoothstep(.2,.225,gema));
  m=mix(x.y,tomF,dentro);A=x.x*mix(1.,.78,dentro*(1.-smoothstep(.0,.03,-min(cruz,gema-.21))));
  A*=cont?1.:ab;
  H+=.75*brl(max(d,0.)*1.34,.1)+.3*dentro*bri;N+=.55*brl(d+.015,.022)+.5*dentro*bri*lin(fav-.49,.06)+1.1*brl(gema-.2,.03)*(.4+bri);
  float o=cont?0.:fase(pr,.16,.66);
  H+=1.1*sino(o)*brl(r-.9-1.05*sai(o),.05);N+=.8*brasas(p,o,2.,.4);`,forca:`
  float sen=-1.;float ap=cont?1.:sai(fase(pr,0.,.2));
  float2 q=(p-float2(0.,sen*(cont?.1*sin(t*4.6):-1.05+2.*sai(fase(pr,.02,.85)))))/1.06;q.y*=-sen;
  float d=divisas(q);
  float2 x=solido(d,.62-.42*q.y+.35*lin(d+.03,.04));
  s=-sen*x.x*ap;
  m=x.y;A=x.x*ap;
  float fr=r-1.05;
  for(int i=0;i<3;i++){
    float n=float(i);float2 z=float2(p.x*(3.1+n),p.y*.62+t*(2.1+.7*n)+n*3.);float c=floor(z.x);z.y+=hx(c+n*9.)*7.;
    float v=fract(z.y);float jan=len(p.x,1.75)*(1.-smoothstep(1.,1.75,abs(p.y)))*step(.35,hx(c*1.7+n));
    float ri=(1.-v)*smoothstep(0.,.12,v)*jan;
    H+=1.05*ri*brl(fract(z.x)-.5,.1);N+=.8*ri*(1.-v)*brl(fract(z.x)-.5,.045);
  }
  float2 z=(p-float2(0.,1.1))*float2(1.,2.8);float on=cont?fract(t*.7):fase(pr,.02,.5);
  H+=(1.-on)*1.2*brl(length(z)-.5-1.25*on,.09)+.35*brl(length(z)-1.15,.07)+.3*brl(max(0.,d),.12);
  N+=(1.-on)*.6*brl(length(z)-.5-1.25*on,.03);`,fraco:`
  float sen=1.;float ap=cont?1.:sai(fase(pr,0.,.2));
  float2 q=(p-float2(0.,sen*(cont?.1*sin(t*4.6):-1.05+2.*sai(fase(pr,.02,.85)))))/1.06;q.y*=-sen;
  float d=divisas(q);
  float2 x=solido(d,.62-.42*q.y+.35*lin(d+.03,.04));
  s=-sen*x.x*ap;
  m=x.y;A=x.x*ap;
  float2 w=float2(p.x*1.5,p.y*.95-t*.85);
  float n=fbm(w+.8*fbm(w*1.7+t*.3));
  float fu=smoothstep(.43,.78,n)*(1.-smoothstep(1.15,1.95,r))*ap;
  A=max(A,.72*fu);if(x.x<.02)m=.05+.5*smoothstep(.55,.85,n);
  H+=.5*fu*smoothstep(.6,.8,n);
  for(int i=0;i<5;i++){
    float j=float(i);float f=fract((cont?t*.5:pr*1.3)+hx(j+1.));
    float2 e=p-float2(1.25*sin(j*2.1+.9),-.7+2.1*f*f);
    float go=length(e*float2(1.,e.y<0.?.36:1.))-.055;
    H+=.9*sino(f)*brl(max(0.,go),.05);N+=.8*sino(f)*(1.-smoothstep(-.03,.02,go));
  }
  H+=.3*brl(max(0.,d),.1);`,tele:`
  float ab=cont?1.:sai(fase(pr,0.,.26))*(1.-pow(fase(pr,.76,1.),2.));
  float2 q=p/float2(.09+.95*ab,.5+1.05*ab);
  float e=length(q);float g=atan(q.y,q.x);
  float tor=g+3.1/(e+.32)-t*2.6;
  float n=fbm(float2(3.*sin(tor),3.*cos(tor))+float2(0.,e*2.4+t*.8));
  float br=pow(.5+.5*sin(3.*tor+4.*n),2.);
  float den=1.-smoothstep(.93,.99,e);
  A=den*.96;m=den*(.04+.62*br*n*smoothstep(.02,.75,e)+.18*(1.-smoothstep(0.,.3,e)));
  float tre=e-.99-.05*(fbmA(g,2.6,t*2.)-.5);
  H+=ab*(1.15*brl(tre,.06)+.4*brl(tre,.2));N+=ab*1.35*brl(tre,.022)*(.65+.35*sin(g*2.-t*5.));
  H+=.7*den*br*n*smoothstep(.3,1.,e);N+=.9*ab*brl(e,.08);
  for(int i=0;i<7;i++){
    float j=float(i);float f=fract(t*.8+j*.37);float gg=j*2.4+f*2.6;
    float2 c=float2(cos(gg),sin(gg)*1.35)*(1.75-1.15*f);
    float2 v=gir(p-c,-gg-2.2);
    N+=1.2*ab*sino(f)*(1.-smoothstep(.4,1.,(abs(v.x)*.5+abs(v.y)*3.)/.12));
    H+=.35*ab*sino(f)*brl(length(v),.07);
  }`,invoca:`
  float cr=cont?1.:fase(pr,0.,.4);
  float2 q=gir(p,t*.45);float g=atan(q.y,q.x);
  float ang=(g+3.1416)/6.2832;
  float des=(1.-smoothstep(cr*1.04-.03,cr*1.04,ang))*mix(smoothstep(0.,.05,ang),1.,step(1.,cr));
  float ponta=cont?0.:brl((ang-cr)*7.,.35)*(1.-step(1.,cr));
  float h=max(abs(q.x)*.866+q.y*.5,-q.y);float hb=max(abs(q.x)*.866-q.y*.5,q.y);
  float2 q2=gir(p,-t*.8);float qd=max(abs(q2.x),abs(q2.y));float qe=(abs(q2.x)+abs(q2.y))*.7071;
  float l1=min(abs(r-1.42),abs(r-1.8));
  float es=r<1.43?min(abs(h-.71),abs(hb-.71)):9.;
  float qu=r<.75?min(abs(qd-.42),abs(qe-.42)):9.;
  float luz=.8+.2*sin(t*5.+g*3.);
  H+=des*luz*(.95*brl(l1,.045)+.75*brl(es,.04)+.5*brl(qu,.03)+.3*brl(l1,.16));
  N+=des*luz*(.95*brl(l1,.014)+.75*brl(es,.014)+.6*brl(qu,.011));
  float f=fract(ang*14.);float id=floor(ang*14.);
  float2 u=float2((f-.5)*2.1,(r-1.61)*7.5);
  float ru=min(abs(u.x+.35*(hx(id)-.5))+step(1.,abs(u.y))*9.,min(seg(u,float2(-.5,-.9+1.2*hx(id+3.)),float2(.5,.1)),seg(u,float2(-.45,.9*hx(id+5.)),float2(.5,.85-1.4*hx(id+8.)))));
  float vez=.45+.55*pow(.5+.5*sin(id*1.9-t*4.),3.);
  H+=des*vez*.9*brl(ru,.16);N+=des*vez*brl(ru,.06);
  H+=ponta*brl(r-1.6,.25)*1.4;N+=ponta*brl(r-1.6,.1)*1.5;
  float sub=cont?.5:sai(fase(pr,.34,.6))*(1.-fase(pr,.78,1.));
  H+=sub*(.26+.3*fbmA(g,2.4,r*2.-t*2.))*(1.-smoothstep(.3,1.45,r));
  for(int i=0;i<6;i++){
    float j=float(i);float v=fract(t*.55+hx(j+2.));float gg=j*2.4;
    float2 c=float2(1.25*cos(gg),1.1*sin(gg)*.8+.5-1.35*v);
    float2 e=abs(p-c);N+=sub*2.*sino(v)*max(0.,1.-(e.x+e.y+20.*e.x*e.y)/.12);
  }`,transf:`
  float vi=cont?1.:sino(pow(sat(pr),.7));
  float gi=a+t*1.6;
  float n=fbm(float2(cos(a),sin(a))*1.7+float2(t*1.1,r*1.8-t*1.4));
  float corpo=1.02+.34*(n-.5)+.13*sin(5.*a+t*4.)*vi+.09*sin(3.*a-t*6.);
  float d=r-corpo;
  float fu=(1.-smoothstep(-.05,.6,d))*smoothstep(-.6,.02,d);
  A=.8*vi*fu*smoothstep(.36,.62,n);m=.08+.62*smoothstep(.5,.86,n);
  H+=vi*(1.*brl(d,.07)+.45*fu*n);N+=vi*.95*brl(d,.022);
  for(int i=0;i<4;i++){
    float j=float(i);
    float es=fract((gi+j*1.5708)/6.2831853-.42*log(r+.05)-.08*n);
    float x=sino(sat(es/.32))*smoothstep(.62,.95,r)*(1.-smoothstep(1.45,1.95,r))*step(es,.32);
    H+=vi*.55*x*x;N+=vi*.55*brl(es-.29,.012)*x*3.;
  }
  float o=cont?fract(t*.6):fase(pr,.42,.86);
  H+=1.1*sino(o)*brl(r-.5-1.4*sai(o),.06);N+=(cont?.6:1.)*brasas(p,o,1.95,1.3);`,impacto:`
  float f=cont?fract(t*.75):pr;float e=sai(fase(f,.05,.5));float fim=1.-smoothstep(.42,.92,f);
  float car=1.-smoothstep(0.,.12,f);
  H+=car*1.4*brl(r-1.1*(1.-f*8.),.07);
  float n=14.;float id=floor((a+3.1416)/6.2831853*n);
  float g=setor(a+3.1416-3.1416/n,n);
  float L=e*(1.05+.9*hx(id+2.));
  float v=r/max(.02,L);
  float lam=sat(1.-abs(g)*r/max(.012,.17*(1.-v)*(.35+v)))*step(v,1.);
  H+=fim*1.6*lam;N+=fim*1.5*lam*lam*(1.-.5*v);
  float cl=1.-fase(f,.05,.42);
  H+=step(.05,f)*cl*2.4*claro(r,.95);N+=step(.05,f)*cl*2.6*claro(r,.45);
  float n1=fbmA(a,2.4,f*4.);
  float o=r-1.85*sai(fase(f,.08,.72));
  float oa=1.-fase(f,.3,.85);
  H+=step(.08,f)*oa*(1.1*brl(o,.06)+.7*smoothstep(-.5,0.,o)*(1.-smoothstep(0.,.05,o))*n1);N+=step(.08,f)*oa*.9*brl(o,.02);
  H+=.8*(1.-fase(f,.4,.95))*step(.16,f)*brl(r-1.45*sai(fase(f,.16,.9)),.035);
  {
    float j=floor((a+3.1416)/.8976);float d0=a+3.1416-(j+.5+.35*(hx(j)-.5))*.8976;
    float2 q=float2(r*cos(d0)-.3-1.4*sai(fase(f,.08,.8)),r*sin(d0));q=gir(q,f*7.*(hx(j+4.)-.5));
    float w=(.15+.09*hx(j+7.))*(1.-.6*f);float d=max(abs(q.x)*.7+abs(q.y)*1.25,abs(q.x+q.y*.4))-w;
    float2 x=solido(d,q.y<q.x*.3?.75:.3);x.x*=step(.08,f)*(1.-fase(f,.6,.95));
    m=mix(m,x.y,x.x);A=max(A,x.x);H+=.35*x.x+.3*(1.-f)*step(.08,f)*brl(max(0.,d),.05);
  }
  N+=1.1*brasas(p,fase(f,.08,.9),2.1,.9);`,arma:`
  float gp=cont?t*2.2:-2.3+4.1*smoothstep(.1,.46,pr)+.1*sin(pr*40.)*(1.-smoothstep(.46,.62,pr))*step(.46,pr);
  float2 q=gir(p,-gp);q.y+=.16;
  float2 x=espada(q);float ap=cont?1.:fase(pr,0.,.1);
  A=x.x*ap;m=x.y;
  float br=len(q.y+1.5-(cont?3.*fract(t*.6):3.4*fase(pr,.44,.7)),.2)*step(abs(q.x),.17);
  N+=x.x*br*1.2;
  H+=.55*brl(max(0.,max(abs(q.x)-.15,max(-1.45-q.y,q.y-.5))),.075);
  float at=mod(atan(p.x,-p.y)-gp+12.5663706,6.2831853);
  float vel=cont?.75:sino(fase(pr,.1,.6));
  float cau=smoothstep(3.1,6.2831,at)*vel;
  float fi=fbm(float2(r*9.,at*.7+t));
  H+=cau*cau*smoothstep(.35,1.25,r)*(1.-smoothstep(1.42,1.62,r))*(.65+1.1*smoothstep(.45,.75,fi));
  N+=cau*cau*(1.3*brl(r-1.5,.025)+.6*brl(r-1.27,.014)+.45*brl(r-1.02,.01));
  if(!cont){float o=fase(pr,.42,.85);float2 c=p-1.3*float2(sin(1.8),-cos(1.8));N+=1.2*brasas(c,o,1.1,.2);H+=1.4*sino(o)*brl(length(c),.13);}`,projetil:`
  float f=cont?fract(t*.7):pr;float e=fase(f,0.,.46);
  float2 c=mix(float2(-1.65,-1.65),float2(0.),e*e);
  float2 q=gir(p-c,-.7854);float vivo=1.-step(.46,f);
  float n=fbm(float2(q.x*2.6+t*9.,q.y*5.));
  float w=.27*(1.+q.x*.42);
  float cau=vivo*step(q.x,.05)*smoothstep(-1.75,.05,q.x);
  float ch=cau*sat(1.-abs(q.y+.22*(n-.5))/max(.02,w));
  H+=1.9*ch*(.45+n);N+=1.3*ch*ch*n;
  float ql=length(q);H+=vivo*(1.7*brl(ql,.17));N+=vivo*2.2*brl(ql,.09);
  float g=fase(f,.46,1.);float ja=step(.46,f);
  float cl=1.-fase(g,0.,.4);
  H+=ja*cl*2.4*claro(r,1.05);N+=ja*cl*2.4*claro(r,.5);
  float R=1.85*sai(g);float nb=fbm(p*2.6+float2(0.,-t*2.));
  float bo=smoothstep(-.75,-.05,r-R)*(1.-smoothstep(-.05,.06,r-R+(nb-.5)*.35));
  H+=ja*(1.-g)*(1.7*bo*nb+1.*brl(r-R,.05));N+=ja*(1.-g)*(.8*brl(r-R,.018)+.8*bo*smoothstep(.5,.8,nb));
  N+=1.3*brasas(p,g,2.05,.5);`,raio:`
  float ab=cont?1.:sai(fase(pr,.1,.36))*(1.-fase(pr,.78,1.));
  float ca1=cont?0.:1.-fase(pr,0.,.16);
  H+=ca1*1.4*brl(r-.95-.9*ca1,.06);
  for(int j=0;j<2;j++){
    float o=float(j);float nn=j==0?6.:9.;
    float gg=a+t*(j==0?.9:-.6)+o*.35;float g=setor(gg,nn);
    float id=floor((gg+3.14159/nn)/(6.2831853/nn));
    float alc=(j==0?1.98:1.6)*ab*(.85+.15*sin(t*7.+id*2.));
    float y=abs(g)*r;float x=smoothstep(.72,.95,r)*(1.-smoothstep(alc-.45,alc,r));
    float w=(j==0?.062:.026)*sat(1.15-(r-.8)/max(.1,alc-.8));
    float ond=.7+.6*pow(.5+.5*sin(r*7.-t*16.+id*2.),3.);w=max(w,.006);
    H+=x*(j==0?1.:.6)*(1.35*brl(y,w)*ond+.28*brl(y,w*2.6));N+=x*(j==0?1.7:.8)*ond*brl(y,w*.42);
    if(j==0){float l=setor(gg,nn);float2 z=float2(r*cos(l)-alc+.12,r*sin(l));float2 u=abs(z);N+=1.8*ab*max(0.,1.-(u.x*.6+u.y+18.*u.x*u.y)/.17);H+=.5*ab*brl(length(z),.07);}
  }
  float pu=.8+.2*sin(t*13.);
  float nu=fbmA(a,2.6,t*2.);
  H+=ab*pu*(1.1*brl(r-.95-.08*(nu-.5),.06)+.35*brl(r-.95,.2));N+=ab*pu*brl(r-.95-.08*(nu-.5),.02);
  for(int i=0;i<6;i++){float n=float(i);float f=fract(t*1.3+hx(n));float gg=n*1.0472-t*.9;float2 q=gir(p,-gg);q.x-=.9+1.1*f;q.y-=.14*sin(n*5.);
    N+=1.4*ab*sino(f)*(1.-smoothstep(.4,1.,(abs(q.x)*.4+abs(q.y)*3.)/.09));}`,relampago:`
  float z=floor(t*12.);float pis=.45+.55*step(.32,hx(z*1.3));
  float cai=cont?1.:fase(pr,.04,.12);float vivo=cont?1.:1.-fase(pr,.62,.95);
  float tr=vivo*pis*step(.01,cai);float fim=-1.9+2.15*cai;
  float d=fioR(p,.21,z,.95,-2.4,fim);
  H+=tr*(1.35*brl(d,.06)+.5*claro(d,.4));N+=tr*1.8*brl(d,.026);
  for(int i=0;i<2;i++){
    float n=float(i);float y0=-1.4+.62*n;float l=n==1.?-1.:1.;
    float2 q=gir(p-float2(.95*vert(y0,z,-2.4,fim),y0),l*(.75+.3*hx(z+n)));
    float e=fioR(q,.15,z+n*5.+2.,.42,0.,.75+.4*hx(z*2.+n));
    float b=tr*step(y0,fim)*(1.-smoothstep(.3,1.15,q.y));H+=.8*b*brl(e,.035);N+=.9*b*brl(e,.014);
  }
  float cl=(cont?.35*step(.75,hx(z+.5)):1.-fase(pr,.1,.32))*step(.1,cont?1.:pr);
  float2 im=(p-float2(0.,.3))*float2(1.,1.5);
  H+=cl*1.8*claro(length(im),.95);N+=cl*2.*claro(length(im),.42);
  for(int i=0;i<2;i++){
    float n=float(i);float w=1.05+.33*n+.42*anelR(a,z+n*8.);
    float v=smoothstep(.38,.56,rui(float2(cos(a),sin(a))*1.5+z*.7+n*4.+30.))*pis*vivo*smoothstep(0.,.05,cai-.9);
    H+=v*(.95*brl(r-w,.045)+.25*brl(r-w,.16));N+=v*1.15*brl(r-w,.015);
  }
  N+=1.1*brasas(im,cont?fract(t*.9):fase(pr,.1,.75),1.9,z*.0+2.);`,explosao:`
  float f=cont?.42+.05*sin(t*3.):pr;
  float e=sai(fase(f,.04,.55));
  float car=1.-smoothstep(0.,.08,f);H+=car*1.5*brl(r-.9*(1.-f*12.),.08);
  float2 w=p*1.5/(.45+.75*e);
  float n=fbm(w+float2(t*.4,-t*.7)+1.1*fbm(w*1.9-t*.3));
  float R=.12+1.72*e;
  float d=r+(n-.5)*.95*e-R;
  float mas=1.-smoothstep(-.16,.0,d);
  float quen=1.25-1.25*r/R*(.55+.45*f)-1.15*fase(f,.28,.92)+1.35*(n-.42);
  float buraco=smoothstep(fase(f,.5,1.)*2.3-.7,fase(f,.5,1.)*2.3,r+n*.7+.25-1.2*step(f,.5));
  A=mas*(.93-.62*fase(f,.42,.95))*buraco;
  m=.05+.12*n+.75*smoothstep(-.12,1.05,quen);
  H+=mas*buraco*1.35*smoothstep(.05,.9,quen);N+=mas*1.5*smoothstep(.62,1.35,quen);
  float cl=1.-fase(f,.05,.28);H+=step(.04,f)*cl*2.4*claro(r,1.3);N+=step(.04,f)*cl*2.7*claro(r,.7);
  float o=r-2.05*sai(fase(f,.06,.6));H+=(cont?.0:1.)*(1.-fase(f,.28,.68))*1.1*brl(o,.05);N+=(cont?0.:1.)*(1.-fase(f,.28,.6))*.8*brl(o,.017);
  float u=cont?fract(t*.6):fase(f,.08,.98);
  H+=.8*brasas(p,u,2.15,.3);N+=1.3*brasas(p,u,2.15,.3);`,chamas:`
  float nas=cont?1.:sai(fase(pr,0.,.3))*(1.-.75*fase(pr,.7,1.));
  float qu=0.;
  if(LIVRE>.5){
    float2 w=float2(p.x*1.25,p.y*.95+t*1.7);
    float n=fbm(w+.75*fbm(w*1.8+float2(t*.4,t)));
    float li=fbm(float2(p.x*3.1,p.y*1.5+t*3.4));
    qu=(n*.95+li*.5-.42)*1.35*nas-.15*(1.-nas);
  }else{
    float2 q=p;q.x+=.13*sin(p.y*3.4+t*5.)*(.9-p.y);
    float2 w=float2(q.x*1.9,q.y*1.15+t*2.6);
    float n=fbm(w+.6*fbm(w*1.6+t));
    float v=(1.32-p.y)/2.95;
    float cone=1.-abs(q.x)/(1.52*sqrt(sat(1.04-v))+.05)-1.4*smoothstep(.72,1.,v);
    float an=r-1.02-.35*(n-.5);
    qu=(cone*1.05-v*.62+1.5*(n-.5)+.1)*nas*smoothstep(0.,.2,v+.22*(n-.5));
    qu=max(qu,.8*nas*brl(an,.17)*(.5+n)*(1.-smoothstep(1.1,1.4,p.y)));
  }
  float mas=smoothstep(.05,.3,qu);
  A=.86*mas;m=.12+.72*smoothstep(.1,1.,qu);
  H+=1.35*smoothstep(.02,.6,qu);N+=1.25*smoothstep(.5,1.05,qu);
  for(int i=0;i<6;i++){
    float j=float(i);float f=fract(t*(.55+.3*hx(j))+hx(j+5.));
    float2 c=LIVRE>.5?float2(3.*(hx(j)-.5),1.5-3.*f):float2(1.35*(hx(j+2.)*2.-1.)*(1.-.35*f)+.15*sin(f*9.+j),1.1-3.*f);
    float2 z=LIVRE>.5?mod(p-c+1.6,3.2)-1.6:p-c;
    float d=length(z*float2(1.6,.8));H+=.7*nas*sino(f)*brl(d,.05);N+=1.4*nas*sino(f)*brl(d,.021);
  }`,cristal:`
  float g=cont?1.:sai(fase(pr,.02,.34));float que=cont?0.:fase(pr,.74,1.);
  for(int k0=0;k0<2;k0++){
    float o=float(k0);float n=k0==0?11.:8.;float gg=a+o*.31;
    float id=floor((gg+3.14159/n)/(6.2831853/n));id=mod(id+n*4.,n);
    float b=setor(gg,n)+(hx(id+o*7.)-.5)*.16;
    float L=(LIVRE>.5?1.4:1.)*(k0==0?1.12:.72)*(.62+.5*hx(id+1.+o*3.));
    float at=cont?1.:sai(fase(g,.25*hx(id+4.),1.));
    float2 q=float2(r*cos(b)-(LIVRE>.5?.04:k0==0?.78:.7)-que*.35,r*sin(b));
    float2 x=prisma(q,max(.05,L*at),(k0==0?.17:.14)*(.4+.6*at));
    x.x*=.93*(1.-que);
    float gl=sat(1.-abs(q.x/L-fract(t*.45+hx(id))*2.+.4)*5.);
    m=mix(m,x.y+.3*gl,x.x);A=max(A,x.x);
    H+=.28*x.x+.4*at*(1.-que)*brl(max(0.,max(abs(q.y)-.13,max(-q.x,q.x-L*at))),.07);N+=.5*x.x*gl;
  }
  float ge=fbm(p*3.4);float cong=(1.-smoothstep(.9*g,1.5*g+.02,r+.5*(ge-.5)));
  H+=.4*cong*smoothstep(.35,.8,ge)*(1.-que);
  float fl=setor(a+t*.2,6.);float2 z=float2(r*cos(fl),abs(r*sin(fl)));
  float ne=z.y;for(int i=0;i<3;i++){float x0=.22+.2*float(i);ne=min(ne,abs((z.x-x0)-z.y*.8)*.78+step(.2-.04*float(i),z.y)*9.+step(z.x,x0-.01)*9.);}
  float vi=step(r,.78)*sat(g*1.4)*(1.-que)*(1.-LIVRE);H+=.7*vi*brl(ne,.028);N+=.75*vi*brl(ne,.011);
  for(int i=0;i<6;i++){float j=float(i);float f=fract(t*.5+hx(j+3.));float2 e=abs(p-float2(1.5*sin(j*2.4),1.4*cos(j*3.1)+.35*f));
    N+=2.*g*sino(f)*max(0.,1.-(e.x+e.y+26.*e.x*e.y)/.17);}
  if(!cont)N+=1.2*brasas(p,fase(pr,.7,1.),2.1,1.1);`,nevoa:`
  float g=cont?1.:sai(fase(pr,0.,.42))*(1.-.6*fase(pr,.75,1.));
  float2 q=LIVRE>.5?p:gir(p,.45*t*(1.2-.35*r));
  float2 w=q*1.05+float2(t*.22,-t*.1);
  float2 v=float2(fbm(w+t*.12),fbm(w+4.7-t*.1));
  float n=fbm(w*1.15+1.15*v);
  float n2=fbm(w*1.15+1.15*v+float2(-.17,-.22));
  float jan=LIVRE>.5?g:1.-smoothstep(1.25*g,1.98*g+.02,r+.5*(v.x-.5));
  float den=smoothstep(.26,.66,n)*jan;
  float luz=sat((n2-n)*-3.6+.5);
  A=.9*den;m=.08+.42*luz+.3*smoothstep(.52,.8,n);
  H+=den*(.18+.5*smoothstep(.55,.78,v.y));N+=.3*den*smoothstep(.66,.82,n);
  for(int i=0;i<5;i++){float j=float(i);float f=fract(t*.23+hx(j+1.));float gg=j*2.4+t*.4;
    float2 c=(LIVRE>.5?1.9:1.35)*float2(cos(gg),sin(gg))*(.45+.55*hx(j));float d=length(LIVRE>.5?mod(p-c+2.,4.)-2.:p-c);
    H+=.8*g*sino(f)*brl(d,.05);N+=1.*g*sino(f)*brl(d,.02);}`,chuva:`
  float vi=cont?1.:sai(fase(pr,0.,.2))*(1.-fase(pr,.8,1.));
  float cai=0.;
  for(int i=0;i<3;i++){
    float n=float(i);float esc=3.6+1.7*n;
    float2 q=float2(p.x*esc+p.y*.62*esc*.32,p.y*(.55+.1*n)-t*(2.9-.45*n));
    float co=floor(q.x);q.y+=hx(co+n*13.)*9.;
    float y=fract(q.y);float x=fract(q.x)-.5+.25*(hx(co*3.1+n)-.5);
    float lig=step(.3,hx(co*1.9+floor(q.y)*.37+n));
    float ri=lig*smoothstep(.25,.93,y)*(1.-smoothstep(.93,.985,y))*(1.-.27*n);
    H+=vi*1.25*ri*brl(x,.12);N+=vi*1.35*ri*ri*brl(x,.05);
  }
  float jan=LIVRE>.5?1.:1.-smoothstep(1.35,1.95,r);H*=jan;N*=jan;
  for(int i=0;i<6;i++){
    float n=float(i);float f=fract(t*1.05+n*.177);float c0=floor(t*1.05+n*.177);
    float2 c=LIVRE>.5?float2(3.6*hx(c0+n*3.),3.6*hx(c0*1.7+n)):float2(1.4*sin(n*2.3+c0),.95+.42*cos(n*4.+c0*2.));
    float2 z=(LIVRE>.5?mod(p-c+1.8,3.6)-1.8:p-c)*float2(1.,2.1);float d=length(z);
    float w=vi*(1.-f);H+=1.*w*(brl(d-.55*f,.035)+.55*brl(d-.32*f,.025));N+=.75*w*brl(d-.55*f,.012);
    float co=length(z*float2(1.,.45)+float2(0.,.22*sino(f*1.6)))-.04*(1.-f);N+=.9*w*brl(max(0.,co),.02);
  }
  if(LIVRE<.5){
    float2 w=float2(p.x*1.5+t*.25,p.y*2.1);float n=fbm(w+.8*fbm(w*1.8-t*.2));
    float nu=smoothstep(.0,.35,1.-length((p-float2(0.,-1.42))*float2(.62,1.75))+.75*(n-.5));
    A=.94*nu*vi;m=.12+.55*n+.38*smoothstep(-1.2,-1.75,p.y);H+=.35*nu*vi*smoothstep(.55,.8,n);
  }else H+=.22*vi*smoothstep(.45,.8,fbm(p*1.1+t*.15));`,coluna:`
  float ab=cont?.92+.05*sin(t*3.):sai(fase(pr,.05,.26))*(1.-pow(fase(pr,.74,1.),2.));
  float de=cont?9.:-2.6+5.*fase(pr,0.,.13);float fo=cont?.5:1.;
  float base=1.12;float w=(.86+.05*p.y)*ab+.012;
  float x=abs(p.x)/w;float corpo=(1.-smoothstep(.72,1.,x))*(1.-smoothstep(base-.12,base+.12*(1.-x*x),p.y))*step(p.y,de);
  float n=fbm(float2(p.x*3.8,p.y*.55+t*1.9));float n2=fbm(float2(p.x*8.,p.y*.32+t*3.1));
  H+=fo*corpo*(.42+.95*smoothstep(.35,.75,n)*(1.-.4*x)+.5*brl(x-.93,.05));
  N+=fo*corpo*(.95*brl(p.x,.17*ab+.01)+.6*smoothstep(.55,.8,n2)*(1.-x));
  float fora=step(p.y,min(base,de));H+=.5*ab*fora*brl(max(0.,abs(p.x)-w),.16);
  float2 z=(p-float2(0.,base-.08))*float2(1.,2.7);float ch=length(z);float g=atan(z.y,z.x);
  float ti=.75+.25*step(.3,fract(g*3.8197+t*.4));
  H+=ab*(1.*brl(ch-1.28*ab,.06)*ti+.6*brl(ch-1.55*ab,.035)+1.1*brl(ch,.5));N+=ab*(.95*brl(ch-1.28*ab,.022)*ti+.5*brl(ch-1.55*ab,.012)+1.2*brl(ch,.22));
  float o=cont?fract(t*.6):fase(pr,.12,.6);H+=1.1*(1.-o)*step(.001,o)*brl(ch-1.*o-.9*o,.08);
  for(int i=0;i<6;i++){float j=float(i);float f=fract(t*.62+hx(j+6.));float2 e=abs(p-float2(1.1*(hx(j)*2.-1.)+.08*sin(f*9.+j),1.1-2.9*f));
    N+=2.2*ab*sino(f)*max(0.,1.-(e.x+e.y*.6+22.*e.x*e.y)/.13);}`,espinhos:`
  float cai=cont?0.:fase(pr,.78,1.);
  float cr=0.;
  float ra=fbmA(a,2.6,r*2.6);
  float ch=1.-smoothstep(1.,1.5,r);float raz=abs(setor(a+.5*(ra-.5),13.))*r;
  float ab0=cont?1.:fase(pr,0.,.16);
  H+=ab0*(1.-cai)*.95*brl(raz,.03)*smoothstep(.55,.75,r)*(1.-smoothstep(1.35*ab0,1.8*ab0+.01,r));
  for(int k0=0;k0<2;k0++){
    float o=float(k0);float n=k0==0?9.:12.;float gg=a+o*.22;
    float id=mod(floor((gg+3.14159/n)/(6.2831853/n))+n*4.,n);
    float b=setor(gg,n)+(hx(id+o*5.)-.5)*.2;
    float at=cont?.95+.05*sin(t*2.2+id*1.7):(sai(fase(pr,.08+.1*hx(id+o),.3+.1*hx(id+o)))+.12*sino(fase(pr,.3,.42)))*(1.-cai);
    float L=(LIVRE>.5?1.35:1.)*(k0==0?1.12:.66)*(.68+.42*hx(id+1.+o))*at+.001;
    float2 q=float2(r*cos(b)-(LIVRE>.5?.02:k0==0?.76:.8),r*sin(b));float cu=.16*(hx(id+9.)-.5)*q.x*q.x*4.;q.y-=cu;
    float v=q.x/L;float w=(LIVRE>.5?1.7:1.)*(k0==0?.2:.15)*(1.-pow(sat(v),.8));
    float d=max(abs(q.y)-w,max(-q.x-.05,q.x-L));
    float gr=rui(float2(q.x*11.,q.y*17.)+id*7.);
    float tom=(q.y<w*.15?.72:.27)+.2*(gr-.5)+.35*sat(v)*step(q.y,w*.15)+.25*lin(q.y-w*.15,.02)-.16*lin(fract(v*3.6+q.y*2.)-.5,.12);
    float2 x=solido(d,tom);x.x*=step(.02,at);
    m=mix(m,x.y,x.x);A=max(A,x.x);H+=.22*at*brl(max(0.,d),.06);
    N+=.8*at*brl(length(q-float2(L,0.)),.035)*(.5+.5*sin(t*4.+id*2.));
  }
  float po=fbm(p*2.6+float2(t*.4,-t*.3));float pv=(cont?.35:sino(fase(pr,.05,.6)))*smoothstep(.4,.75,po)*len(r-.95,.65);
  float q0=pv*.55*(1.-A);m=mix(m,.32+.3*po,q0>0.?1.-A:0.);A=max(A,q0);
  if(!cont)H+=.9*brasas(p,fase(pr,.1,.7),1.9,.6);`,correntes:`
  float ap=cont?1.:sai(fase(pr,.02,.34));float ten=cont?.02*sin(t*3.):.09*sin(pr*60.)*(1.-fase(pr,.34,.52))*step(.34,pr);
  float que=cont?0.:fase(pr,.82,1.);
  for(int i=0;i<2;i++){
    float sn=i==0?1.:-1.;
    float2 q=gir(p,sn*.72);q.y+=.1*cos(q.x*1.2)*sin(t*2.+sn)*.6+ten*cos(q.x*1.6);
    float u=q.x*1.75+sn*(1.-ap)*4.2;
    float vis=(1.-smoothstep(1.86*ap,1.9*ap+.01,abs(q.x)))*(1.-que);
    float f1=fract(u)-.5;float f2=fract(u+.5)-.5;
    float2 e=float2(max(0.,abs(f1)-.2)/1.75,q.y);
    float elo=abs(length(e)-.145)-.052;
    float per=max(abs(f2)/1.75-.17,abs(q.y)-.055);
    float2 x=solido(elo,.5-2.6*q.y*sign(length(e)-.145)-.9*(length(e)-.145)*8.*sign(q.y)*.35+.35*lin(length(e)-.128,.02)*step(q.y,0.));
    float2 y=solido(per,.42-5.*q.y+.4*lin(q.y+.02,.018));
    x.x*=vis;y.x*=vis;
    H+=.38*vis*brl(max(0.,min(elo,per)),.085);
    m=mix(m,y.y,y.x);A=max(A,y.x);m=mix(m,x.y,x.x);A=max(A,x.x);
    float pul=len(abs(q.x)-(cont?2.*fract(t*.55):2.1*fase(pr,.36,.7)),.22)*vis;
    N+=.95*pul*max(x.x,y.x);H+=.6*pul*brl(q.y,.12);
    float2 po=float2(abs(q.x)-1.82*ap,q.y);float es=max(abs(po.x)*.5+abs(po.y)-.15,-.2);
    float2 z=solido(es,.6-2.4*q.y);z.x*=(1.-que);m=mix(m,z.y,z.x);A=max(A,z.x);H+=.35*brl(max(0.,es),.07)*(1.-que);
  }
  float tr=cont?1.:sai(fase(pr,.3,.44))*(1.-que);
  float2 q=p/max(.05,tr);
  float arc=max(abs(length(q-float2(0.,-.2))-.2)-.05,q.y+.17);
  float2 cx=abs(q-float2(0.,.1))-float2(.3,.23);float cai=length(max(cx,float2(0.)))+min(0.,max(cx.x,cx.y))-.05;
  float2 x=solido(arc,.7-1.6*q.x);m=mix(m,x.y,x.x*step(.05,tr));A=max(A,x.x*step(.05,tr));
  float fe=min(length(q-float2(0.,.04))-.075,max(abs(q.x)-.03-.05*(q.y-.05),abs(q.y-.16)-.11));
  x=solido(cai,.55-.85*(q.y-.1)-.35*q.x+.3*lin(cai+.03,.03));
  m=mix(m,x.y*smoothstep(0.,.03,fe),x.x*step(.05,tr));A=max(A,x.x*step(.05,tr));
  N+=tr*(1.-smoothstep(-.02,.03,fe))*(.5+.5*sin(t*5.));H+=.5*tr*brl(max(0.,min(cai,arc)),.09);
  if(!cont){float o=fase(pr,.33,.72);H+=1.2*sino(o)*brl(r-1.75*sai(o),.05);N+=1.1*brasas(p,o,1.9,.7)+1.2*brasas(p,que,2.,1.9);}`,garras:`
  float f=cont?fract(t*.65):pr;
  float2 q=gir(p,.62);float n=fbm(float2(q.y*7.,q.x*3.));
  for(int i=0;i<4;i++){
    float j=float(i)-1.5;
    float y=q.y+.13*j*j-.12;float alc=1.42-.13*abs(j);
    float x0=j*.44-.2*y*y+.03*(n-.5);
    float d=q.x-x0;
    float t0=.05+.045*float(i);
    float cab=-alc+2.*alc*sai(fase(f,t0,t0+.2));
    float jan=step(y,cab)*step(abs(y),alc);float po2=1.-smoothstep(alc*.55,alc,abs(y));
    float w=.15*pow(sat(1.-y*y/(alc*alc)),.75)*(1.-.75*fase(f,.45,.98))+.004;
    float ra=1.-smoothstep(w*.55,w,abs(d)+.07*(n-.5));
    float dep=smoothstep(cab-1.3,cab,y);
    A=max(A,jan*ra*.96);if(jan*ra>.01)m=mix(.03,.4,sat(-d/w*.7+.3)*.6);
    float bo=abs(abs(d)-w*.85);
    H+=jan*(1.1*brl(bo,.03)+.5*brl(d,.16)*(1.-fase(f,.4,.9)))*po2*(1.-.6*fase(f,.5,.95));
    N+=jan*(1.05*brl(bo,.011)+1.9*po2*dep*brl(d,.05)*(1.-fase(f,.32,.6)));
    float po=length(float2(d,y-cab));float vo=sino(fase(f,t0,t0+.24));H+=1.6*vo*brl(po,.1);N+=1.9*vo*brl(po,.045);
  }
  N+=1.15*brasas(gir(p,-.9),fase(f,.14,.85),2.,.45);`,laminas:`
  float ab=cont?1.:sai(fase(pr,0.,.3));float dis=cont?0.:fase(pr,.74,1.);
  float gg=a-t*2.7;float g=setor(gg,6.);
  float R=1.36*ab+.75*dis*dis;
  float2 q=float2(r*cos(g)-R,r*sin(g));
  float2 z=gir(q,-2.2)/.52;z.y-=.15;
  float2 x=espada(z);
  float atr=mod(gg+6.2831853*4.+.1,1.0471976)/1.0471976;
  float tr=pow(atr,2.2)*(1.-smoothstep(.86,1.,atr));
  float n=fbm(float2(r*11.,gg*1.3));
  float fx=(1.-smoothstep(.0,.17,abs(r-R)))*(1.-dis);
  H+=ab*.8*(1.-dis)*(1.-smoothstep(.05,.5,abs(r-R)))*tr*smoothstep(.35,.7,n);N+=ab*(1.-dis)*(.75*tr*brl(r-R-.05,.014)+.5*tr*brl(r-R+.07,.009));
  A=x.x*ab*(1.-dis);m=x.y;
  float gl=pow(.5+.5*sin(t*6.+floor((gg+.5236)/1.0472)*2.1),8.);
  N+=x.x*.75*gl;H+=.5*ab*(1.-dis)*brl(max(0.,max(abs(z.x)-.17,abs(z.y+.5)-1.))*.52,.06);
  H+=.45*ab*(1.-dis)*brl(r-.93,.035)*(.5+.5*sin(3.*a+t*5.));N+=.3*ab*(1.-dis)*brl(r-.93,.012);
  if(!cont){float o=fase(pr,.22,.62);H+=1.*sino(o)*brl(r-1.95*sai(o),.045);}`,orbes:`
  float ab=cont?1.:sai(fase(pr,0.,.3));float fu=cont?0.:pow(fase(pr,.7,.92),2.);float es=cont?0.:fase(pr,.86,1.);
  float R=1.42*ab*(1.-fu);
  H+=ab*(1.-fu)*.4*brl(length(p*float2(1.,1.18))-R,.03);
  {
    float2 pe=p*float2(1.,1.18);float ra=length(pe);float gi=t*2.1+fu*3.;float ae=atan(pe.y,pe.x)-gi;
    float n=floor(ae/1.2566+.5);float g0=gi+n*1.2566;n=mod(n+10.,5.);
    float2 c=R*float2(cos(g0),sin(g0)/1.18);float fr=.5+.5*sin(g0);
    float w=(.2+.05*fr)*(1.-.5*fu);float2 q=p-c;float d=length(q);
    float2 e=q/w;float z=sqrt(sat(1.-dot(e,e)));
    float lu=sat(dot(float3(e,z),float3(-.48,-.62,.62)));
    float nu=fbm(e*1.7+float2(t*1.5+n*3.,n));
    float2 x=solido(d-w,.1+.44*lu+.42*pow(lu,9.)+.34*(nu-.5)+.25*(1.-z)*(1.-z));
    x.x*=ab*(1.-es);m=x.y;A=x.x;
    H+=ab*(1.-es)*(.95*brl(max(0.,d-w),.075)+.35*claro(d,.55));N+=x.x*(.9*pow(lu,14.)+.35*smoothstep(.55,.8,nu));
    float g=mod(-ae,1.2566);float ca2=smoothstep(.02,.14,g)*(1.-smoothstep(.14,1.2,g));
    H+=ab*(1.-fu)*ca2*.95*brl(ra-R-.03*sin(g*13.-t*9.),.09*(1.2-g)*.7+.015);N+=ab*(1.-fu)*ca2*.8*brl(ra-R,.02);
  }
  H+=2.*es*(1.-es)*4.*brl(r,.3)*.6+1.4*sino(es)*brl(r-1.7*sai(es),.06)+fu*brl(r,.2);N+=2.*sino(es)*brl(r,.17);
  N+=1.1*brasas(p,es,2.,.2);`,mente:`
  float f=cont?1.:sai(fase(pr,0.,.32))*(1.-pow(fase(pr,.8,1.),2.));
  float n=fbmA(a,1.3,r*1.6-t*.7);
  float on=5.*log(r+.12)*1.15-t*2.6;
  for(int i=0;i<2;i++){
    float o=float(i);float fa=(i==0?2.:-3.)*a+on*(i==0?1.6:1.)+1.6*(n-.5)+o;
    float x=pow(.5+.5*sin(fa),i==0?5.:12.)*smoothstep(.72,1.02,r)*(1.-smoothstep(1.35*f,1.98*f+.01,r));
    H+=(i==0?.95:.5)*x;N+=(i==0?.4:.3)*x*x;
  }
  float pis=cont?1.-.93*smoothstep(.94,.985,fract(t*.31)):1.;
  float2 q=p/.95;float ax=abs(q.x);
  float pal=.56*f*pis*(1.-ax*ax);
  float d=max((abs(q.y)-pal)*.8,ax-1.);
  float2 pu=float2(.1*sin(t*1.3),.05*cos(t*1.7));
  float2 ir=q-pu;float ri=length(ir);float gi=atan(ir.y,ir.x);
  float est=fbmA(gi,3.4,ri*3.+t*.2);
  float tom=.1+.1*len(q.y+.1,.5);
  tom=mix(tom,.38+.55*est*smoothstep(.1,.36,ri)+.25*lin(ri-.36,.04),1.-smoothstep(.37,.39,ri));
  float pup=length(ir*float2(2.4,.8))-.17;tom=mix(tom,0.,1.-smoothstep(0.,.03,pup));
  tom=mix(tom,1.,1.-smoothstep(.05,.075,length(ir-float2(-.12,-.13))));
  float2 x=solido(d,tom);x.x*=step(.05,f)*.97;m=mix(m,x.y,x.x);A=max(A,x.x);
  H+=f*(1.1*brl(d,.045)+.4*brl(max(0.,d),.18))+.6*x.x*brl(ri-.37,.05);N+=f*1.05*brl(d,.015)+.6*x.x*brl(ri-.37,.016)+.7*x.x*brl(pup,.02);
  float ci=abs(setor(a+1.5708,14.))*r;float cj=step(p.y,0.)*smoothstep(.03,.06,d)*(1.-smoothstep(.12,.27,d));
  H+=f*pis*cj*brl(ci,.02);
  for(int i=0;i<6;i++){float j=float(i);float v=fract(t*.4+hx(j+1.));float gg=j*1.0472+t*.5;float2 e=abs(gir(p-1.55*f*float2(cos(gg),sin(gg)),gg));
    N+=1.9*f*sino(v)*max(0.,1.-(e.x*.7+e.y+24.*e.x*e.y)/.14);}`,petalas:`
  float vi=cont?1.:sai(fase(pr,0.,.15));
  for(int i=0;i<3;i++){
    float n=float(i);
    float es=fract((a+t*(1.9+.3*n)+n*2.1)/6.2831853);float rr=.82+.36*n+.13*sin(a*2.+n*2.+t);
    float x=smoothstep(.35,1.,es)*vi*(1.-smoothstep(.98,1.,es));
    H+=.7*x*x*brl(r-rr,.045);N+=.5*x*x*brl(r-rr,.014);
  }
  for(int i=0;i<9;i++){
    float n=float(i);float f=fract((cont?t*.3:pr*1.05)+hx(n)*(cont?1.:.45));
    float g=n*2.4+f*4.6;float R=.35+1.45*sai(f*.95);
    float2 q=gir(p-R*float2(cos(g),sin(g)*.94),-(g*1.4+n+.5*sin(t*3.+n)));
    if(dot(q,q)>.36)continue;
    float w=.3+.1*hx(n+4.);q/=w;q.x/=(.62+.38*cos(f*11.+n*2.))>0.3?1.:1.;
    float gi=.45+.55*abs(cos(f*8.+n*1.7));q.y/=gi;
    float lar=.46*sqrt(sat((q.x+1.)*.62)*sat(1.-q.x));
    float d=max(abs(q.y)-lar,abs(q.x)-1.)*w*gi;
    float ner=abs(q.y);float ve=lin(fract(q.x*3.4-abs(q.y)*2.2)-.5,.09);
    float tom=(q.y<0.?.6:.32)+.2*q.x+.28*lin(ner,.07)*step(q.x,.75)-.12*ve+.25*(1.-gi);
    float2 x=solido(d,tom);x.x*=vi*smoothstep(0.,.1,f)*(1.-smoothstep(.8,1.,f));
    m=mix(m,x.y,x.x);A=max(A,x.x);H+=.3*vi*sino(f)*brl(max(0.,d),.06);
  }
  if(!cont){float o=fase(pr,.02,.5);H+=1.*sino(o)*brl(r-1.7*sai(o),.06);}
  for(int i=0;i<5;i++){float j=float(i);float f=fract(t*.6+hx(j+7.));float gg=j*2.4-t;float2 e=abs(p-1.5*hx(j+2.)*float2(cos(gg),sin(gg))-float2(0.,.3-.6*f));
    N+=1.8*vi*sino(f)*max(0.,1.-(e.x+e.y+24.*e.x*e.y)/.13);}`},Ac=["coluna","correntes","chuva","nevoa","relampago"],kc=["cura","forca","fraco","arma","relampago","espinhos","correntes","garras","laminas","orbes","petalas","cristal"],jc=["espinhos","garras","laminas","orbes","petalas","cristal"],Nc=["nevoa","chamas","chuva"],En=`
  A=sat(A)*env;
  float3 mat=tinta(m);
  float3 sinal=s>0.?float3(.16,.97,.4):float3(1.,.17,.14);
  sinal=mix(mix(float3(.075,.016,.035),sinal,smoothstep(.04,.42,m)),float3(1.,1.,.82),.6*smoothstep(.62,1.,m));
  mat=mix(mat,sinal,step(.02,abs(s)));
  float3 luz=chama(H,N)*env*jan;
  float3 cor=min(float3(1.),mat*A+luz*(1.-.55*A));
  float alfa=sat(max(A+(1.-A)*max(luz.x,max(luz.y,luz.z)),max(cor.x,max(cor.y,cor.z))));`,Rn=a=>`
  const float LIVRE=${a?"1.":"0."};
  bool cont=prog<0.;
  float A=0.;float m=0.;float H=0.;float N=0.;float s=0.;`,ar=a=>`half4 main(float2 coord){
  float2 p=(coord/size*2.-1.)/max(.01,rin);
  float r=length(p);float borda=1./max(.01,rin);
  if(r>borda)return half4(0.);
  float a=atan(p.y,p.x);${Rn(!1)}
  float pr=cont?fract(time*.6):prog;float t=cont?time:prog*1.7;
  {${a.corpo}}
  float env=cont?${a.cobre?".92":"mix(.3,1.,smoothstep(.72,1.02,r))"}:smoothstep(0.,.04,prog)*(1.-smoothstep(.82,1.,prog));
  float jan=1.-smoothstep(borda*.8,borda*.99,r);
  ${En}
  float bo=opac*(1.-smoothstep(borda*.93,borda,r));
  return half4(half3(cor*bo),half(alfa*bo));
}`,Ic=`
uniform float casas;
uniform float forma;
uniform float2 orig;
uniform float2 foco;
uniform float2 dir;
uniform float raio;
uniform float bloco;
uniform float larg;
uniform float ladoR;
float kk(float d){return floor(abs(d)+.75);}
float d35(float x,float y){return max(x,y)+floor(min(x,y)/2.+.001);}
float dentro(float2 c){
  float2 v=c+.5-orig;
  if(forma<.5)return step(d35(kk(v.x),kk(v.y)),raio+.01);
  if(forma<1.5){
    float2 e=max(max(orig-c,c-(orig+bloco-1.)),float2(0.));
    return step(d35(e.x,e.y),raio+.01);
  }
  if(forma<2.5)return step(0.,min(v.x,v.y))*step(max(v.x,v.y),raio);
  if(forma<3.5){
    float L=length(v);
    return step(.01,L)*step(.7061,dot(v,dir)/max(.01,L))*step(d35(kk(v.x),kk(v.y)),raio+.01);
  }
  bool mx=abs(dir.x)>=abs(dir.y)-.001;
  float2 z=mx?v:v.yx;float2 u=mx?dir:dir.yx;float2 o=mx?orig:orig.yx;float cb1=mx?c.y:c.x;
  float an=z.x*(u.x<0.?-1.:1.);
  float jb=floor(o.y+an*u.y/abs(u.x)+.001);
  float w0=ladoR<0.?-ceil((larg-1.)/2.):-floor((larg-1.)/2.);
  float w=cb1-jb;
  return step(.01,an)*step(d35(kk(an),kk(jb+.5-o.y)),raio+.01)*step(w0-.01,w)*step(w,w0+larg-.99);
}
`,Wo=a=>`half4 main(float2 coord){
  float2 x=coord/size*casas;
  float2 cs=floor(x);
  if(dentro(cs)<.5)return half4(0.);
  float lim=1.;
  // só os três vizinhos do lado em que o ponto está podem ficar a menos de meia casa
  float2 bb=x-cs-.5;float2 lado=float2(bb.x<0.?-1.:1.,bb.y<0.?-1.:1.);float2 fal=.5-abs(bb);
  if(dentro(cs+float2(lado.x,0.))<.5)lim=min(lim,fal.x);
  if(dentro(cs+float2(0.,lado.y))<.5)lim=min(lim,fal.y);
  if(dentro(cs+lado)<.5)lim=min(lim,length(fal));
  ${Rn(!0)}
  float dist=length(cs+.5-foco)/max(1.,rin);
  float pr=cont?fract(time*.6+.37*dist):prog;float t=cont?time:prog*1.7;
  ${a.casa||a.campo?`float sem=h2(cs+3.);
  float vez=.3*min(1.,${a.campo?"length(x-foco)/max(1.,rin)":"dist"});
  pr=cont?pr:sat((prog-vez)/.68);
  t=cont?time${a.casa?"+sem*7.":""}:${a.campo?"prog":"pr"}*1.7;`:""}
  ${a.casa?`float2 p=(fract(x)-.5-.07*float2(sem-.5,fract(sem*7.3)-.5))*(3.55+.7*fract(sem*13.7));
  if(${a.gira?"true":"k>9."})p=gir(p,sem*6.2831853);`:`float2 p=(x-foco)${a.campo?"*1.15":"/max(.5,rin)*1.85"};`}
  float r=length(p);float a=atan(p.y,p.x);
  {${a.corpo}}
  float env=cont?.8:smoothstep(0.,.05,pr)*(1.-smoothstep(.8,1.,pr));
  float2 mc=abs(fract(x)-.5);
  float jan=${a.casa?"1.-smoothstep(.34,.5,max(mc.x,mc.y))":"1."};
  float chao=cont?1.:smoothstep(0.,.08,prog)*(1.-smoothstep(.84,1.,prog));
  ${En}
  // chão tingido, com veios que correm, a frente que varre a área ao usar e a borda acesa
  float dl=length(x-foco)/max(1.,rin);float tt=cont?time:prog*1.7;
  float n0=rui(x*.9+float2(tt*.16,-tt*.12));float ve=abs(fbm(x*1.35+2.3*n0+tt*.07)-.5);
  float fr=dl-1.5*sai(sat(prog/.55));
  float ond=cont?.16*brl(fract(dl*.5-time*.13)-.5,.05):(1.-smoothstep(.4,.6,prog))*(brl(fr,.05)+.6*smoothstep(-.4,0.,fr)*step(fr,0.));
  float bor=.95*brl(lim,.035)+.5*max(0.,brl(lim,.13)-.064);
  float cor0=.55+.45*sin(atan(x.y-foco.y,x.x-foco.x)*3.-tt*3.);
  float3 so=chama(chao*(.05+.13*n0+.34*brl(ve,.016)+.8*ond+bor*(.75+.35*cor0)),chao*(.5*ond*step(0.,-fr+.05)*step(0.,prog)+.6*brl(lim,.012)*cor0));
  float as=max(max(so.x,max(so.y,so.z)),.15*chao);
  cor+=so*(1.-alfa);alfa+=as*(1.-alfa);
  return half4(half3(min(cor,float3(1.))*opac),half(sat(max(alfa,max(cor.x,max(cor.y,cor.z))))*opac));
}`,Ec=`
uniform float casas;
uniform float2 inicio;
uniform float2 destino;
half4 main(float2 coord){
  float2 x=coord/size*casas;
  float2 ab=destino-inicio;float dist=max(.01,length(ab));
  float2 e=ab/dist;float2 v=x-inicio;
  float2 p=float2(dot(v,e),dot(v,float2(-e.y,e.x)));
  float2 q=p-float2(dist,0.);float r=length(q);float a=atan(q.y,q.x);
  float H=0.;float N=0.;float t=prog;float ro=length(p);
  if(abs(p.y)>(k<2.5?.85:1.6)&&r>rin*3.4+.2&&ro>1.)return half4(0.);
  if(k<.5){
    // fita de energia: cometa com duas fitas trançadas e poeira que fica para trás
    float h=dist*(t*t*(1.6-.6*t));
    float cau=step(p.x,h)*step(0.,p.x)*smoothstep(h-1.9,h,p.x);
    for(int i=0;i<2;i++){float y=.15*sin(7.*p.x-t*9.+float(i)*3.1416)*smoothstep(h,h-.5,p.x);H+=1.1*cau*brl(p.y-y,.045);N+=.9*cau*cau*brl(p.y-y,.016);}
    float d=length(p-float2(h,0.));H+=1.7*brl(d,.12);N+=2.*brl(d,.055);
    float2 z=float2(p.x*5.,p.y*7.);float2 c=floor(z);float so=h2(c+3.);
    N+=1.2*cau*step(.72,so)*len(length(fract(z)-.5),.24)*len(p.y,.38);
    H+=(1.-smoothstep(0.,.35,t))*brl(ro-.55*(1.-t*2.),.05);
  }else if(k<1.5){
    float u=fase(t,.06,.5);float h=dist*u*u*(1.4-.4*u);
    float car=1.-fase(t,.0,.1);H+=1.6*sino(t/.12)*brl(ro,.16)+car*brl(ro-.6*car,.05);N+=1.6*sino(t/.12)*brl(ro,.07);
    float2 z=p-float2(h,0.);float voa=step(.03,t)*(1.-step(.5,t));
    float n=fbm(float2(z.x*2.2+t*24.,z.y*6.));
    float cau=voa*step(z.x,.06)*step(-.1,p.x)*smoothstep(-2.1,.06,z.x);
    float w=.3*(1.+z.x*.4)+.02;float ch=cau*sat(1.-abs(z.y+.2*(n-.5)*sat(-z.x*2.))/w);
    H+=2.1*ch*(.35+n);N+=1.5*ch*ch*smoothstep(.35,.8,n);
    float lz=length(z*float2(.85,1.));float ca3=.9+.1*sin(t*90.);
    H+=voa*2.*brl(lz,.15*ca3);N+=voa*2.6*brl(lz,.085*ca3);
    float2 e=float2(p.x*4.6,p.y*6.5+2.*sin(p.x*3.));float so=h2(floor(e)+5.);
    N+=1.6*step(.7,so)*len(length(fract(e)-.5),.27)*step(p.x,h)*step(0.,p.x)*smoothstep(h-2.6,h-.2,p.x)*len(p.y,.42)*(1.-fase(t,.5,.72));
    float g=fase(t,.5,1.);float ja=step(.5,t);float R=rin*(.35+2.5*sai(g));
    float cl=1.-fase(g,0.,.38);H+=ja*cl*2.4*claro(r,rin*1.7);N+=ja*cl*2.5*claro(r,rin*.85);
    float nb=fbm(q*3.4/max(.3,rin*2.)+float2(0.,-t*3.));float d=r-R;
    float bo=smoothstep(-rin*1.2,-.04,d)*(1.-smoothstep(-.05,.05,d+(nb-.5)*.3));
    H+=ja*(1.-g)*(1.9*bo*nb+1.1*brl(d,.045));N+=ja*(1.-g)*(1.*bo*smoothstep(.5,.78,nb)+.9*brl(d,.016));
    float be=brasas(q/max(.2,rin),g,3.,.5)+.7*brasas(q/max(.2,rin),sat(g*1.2),2.2,1.9);N+=1.3*be;H+=.5*be;
  }else if(k<2.5){
    float car=fase(t,0.,.14);float li=smoothstep(.12,.17,t)*(1.-smoothstep(.68,.92,t));
    float h=dist*fase(t,.12,.22);
    H+=(1.-smoothstep(.1,.2,t))*(1.4*brl(ro-.7*(1.-car),.05)+1.6*car*brl(ro,.13))+li*1.5*brl(ro,.2);N+=car*(1.-fase(t,.8,.95))*1.9*brl(ro,.08);
    float no=smoothstep(-.08,.16,p.x)*(1.-smoothstep(h-.03,h,p.x));
    float n=fbm(float2(p.x*2.6-t*38.,p.y*5.));float n2=fbm(float2(p.x*6.-t*70.,p.y*13.));
    float w=.115*li*(.82+.36*n);
    float d=abs(p.y+.035*(n2-.5));
    H+=no*li*(2.1*(1.-smoothstep(w*.5,w*1.9,d))*(.45+n2)+.75*brl(d,.17));
    N+=no*li*(2.4*(1.-smoothstep(w*.25,w*.95,d))+.0);
    for(int i=0;i<2;i++){float o=float(i)*3.1416;float fx=p.x*4.2-t*34.+o;float y=.22*sin(fx);float fr=.45+.55*cos(fx);H+=no*li*fr*1.1*brl(p.y-y,.026);N+=no*li*fr*.7*brl(p.y-y,.01);}
    float an=fract(p.x*.9-t*7.);H+=no*li*.8*brl(an-.5,.035)*len(p.y,.27);
    float im=smoothstep(.2,.24,t)*(1.-smoothstep(.7,.95,t));
    H+=im*(2.2*claro(r,rin*1.2)+1.1*brl(r-rin*(1.+.12*(fbmA(a,2.6,t*20.)-.5)),.045));N+=im*(2.4*claro(r,rin*.6)+.8*brl(r-rin,.016));
    float fa=pow(sat(cos(a*9.+floor(t*30.)*2.3)),14.)*(1.-smoothstep(rin*.8,rin*(1.5+.6*hx(floor(t*30.))),r));H+=im*1.4*fa;N+=im*1.*fa;
    N+=1.2*brasas(q/max(.2,rin),fract(fase(t,.2,.95)*2.),2.7,.4)*im;
    float g=fase(t,.68,1.);H+=1.2*sino(g)*brl(r-rin*(1.+1.5*g),.04);
  }else{
    float z=floor(t*19.);
    float fim=dist*fase(t,.0,.1)+.01;float2 u=float2(p.y,p.x);
    float ap=(1.-fase(t,.66,.96))*(.42+.58*step(.3,hx(z)));
    float d=fioR(u,.24,z,1.,0.,fim);
    H+=ap*(1.6*brl(d,.045)+.55*claro(d,.4));N+=ap*2.1*brl(d,.02);
    float y2=fioR(u,.2,z+20.,1.3,0.,fim);H+=ap*.8*brl(y2,.026);N+=ap*.7*brl(y2,.01);
    for(int i=0;i<3;i++){
      float n=float(i);float xi=dist*(.16+.26*n+.1*hx(z+n));float l=hx(z*1.7+n)>.5?1.:-1.;
      float2 q=gir(u-float2(vert(xi,z,0.,fim),xi),l*(.6+.4*hx(z+n*2.)));
      float e=fioR(q,.13,z+n*3.,.4,0.,.6+.6*hx(n+z*2.));
      float b=ap*step(xi,fim)*(1.-smoothstep(.25,1.1,q.y));H+=.85*b*brl(e,.026);N+=.85*b*brl(e,.01);
    }
    float cl=step(.09,t)*(1.-fase(t,.1,.34))+.3*ap*step(.6,hx(z+.3));
    H+=cl*2.2*claro(r,rin*1.7)+ap*1.2*brl(ro,.13);N+=cl*2.3*claro(r,rin*.8)+ap*1.3*brl(ro,.05);
    for(int i=0;i<2;i++){float n=float(i);float w=rin*(1.05+.3*n)+.22*anelR(a,z+n*8.);
      float v=step(.09,t)*ap*smoothstep(.36,.55,rui(float2(cos(a),sin(a))*1.5+z*.7+n*4.+30.));H+=v*(1.1*brl(r-w,.028)+.25*brl(r-w,.1));N+=v*1.2*brl(r-w,.01);}
    N+=1.2*brasas(q/max(.2,rin),fase(t,.09,.75),2.8,2.);
  }
  float2 bq=min(x,casas-x);
  float3 cor=chama(H,N)*(1.-smoothstep(.92,1.,t))*smoothstep(0.,.5,min(bq.x,bq.y))*opac;
  return half4(half3(cor),half(max(cor.x,max(cor.y,cor.z))));
}`,Tn=a=>({id:a,corpo:Qt[a],cobre:Ac.includes(a),casa:kc.includes(a),gira:jc.includes(a),campo:Nc.includes(a)}),Rc=Object.keys(Qt),On=a=>Object.hasOwn(Qt,a),ge=new Map;function Pn(a){if(!ge.has(a)){const[t,e]=a.split("-"),o=Tn(Object.hasOwn(Qt,e)?e:"impacto");ge.set(a,Mc+(t==="crv"?Ec:t==="cra"?Ic+Wo(o):ar(o)))}return ge.get(a)}const Tc=a=>/^cr[av]?(-|$)/.test(a||"");function Sn(a){const t=a.f==="emanacao"?a.blk.n:1,e=a.R,o=a.f==="emanacao"?[a.blk.x,a.blk.y]:a.f==="quadrado"?[a.box[0],a.box[1]]:a.o,s=a.f==="emanacao"?[o[0]+t/2,o[1]+t/2]:a.f==="quadrado"?[o[0]+e/2,o[1]+e/2]:o,n=a.W||1,r=a.f==="quadrado"?0:e+(a.f==="reta"?n:1),i=Math.floor(o[0])-r,f=Math.floor(o[1])-r,l=a.f==="quadrado"?e:2*r+(a.f==="emanacao"?t:1),u=(a.ang||0)*Math.PI/180;return{x:i,y:f,l,uni:{casas:l,forma:{circulo:0,emanacao:1,quadrado:2,cone:3,reta:4}[a.f],orig:[o[0]-i,o[1]-f],foco:[s[0]-i,s[1]-f],dir:[Math.cos(u),Math.sin(u)],raio:e,bloco:t,larg:n,ladoR:a.lado<0?-1:1,rin:a.f==="quadrado"?e/2:a.f==="emanacao"?e+t/2:e}}}function Oc(a,t,e,o,s){const n={projetil:1,raio:2,relampago:3},r=(c,p)=>{const d=Math.max(Math.abs(c.x-t.x),Math.abs(c.y-t.y))+3.4,h=(c.x+t.x-d)/2,m=(c.y+t.y-d)/2;return{sk:"crv",x:h,y:m,l:d,uni:{k:p,casas:d,inicio:[t.x-h,t.y-m],destino:[c.x-h,c.y-m],rin:c.r||.5}}},i=c=>{const p=2.2*c.r;return{sk:"cr-"+a,x:c.x-p,y:c.y-p,l:2*p,uni:{k:0,rin:1/2.2},tok:c.id}};if(o){const c=s(o),p={x:c.x+c.uni.foco[0],y:c.y+c.uni.foco[1],r:.5},d=(o.f==="circulo"||o.f==="quadrado")&&Math.hypot(p.x-t.x,p.y-t.y)>1,h=[1900,[{sk:"cra-"+(a==="projetil"?"explosao":a),x:c.x,y:c.y,l:c.l,uni:{k:0,...c.uni}}]];return d?[[a==="projetil"?520:420,[{...r(p,0)}]],h]:[h]}const f=e.filter(c=>c.id!==t.id),l=e.some(c=>c.id===t.id)||!e.length,u=[];return n[a]?(u.push([a==="projetil"?1250:1100,[...f.map(c=>r(c,n[a])),...l?[i(t)]:[]]]),u):(f.length&&u.push([420,f.map(c=>r(c,0))]),u.push([1700,[...f,...l?[t]:[]].map(i)]),u)}const bo=a=>({corpo:"@C",...a});ar(bo({})),ar(bo({cobre:!0})),Wo(bo({})),Wo(bo({casa:!0})),Wo(bo({campo:!0})),Wo(bo({casa:!0,gira:!0})),Object.fromEntries(Rc.map(a=>{const t=Tn(a);return[a,[t.cobre?"t1":"t0",t.campo?"a2":t.casa?t.gira?"a3":"a1":"a0"]]}));const vr=(a,t)=>{const e=a||t&&t[0]||"Neutro";return e==="Trevas"?["#7a2fd0","#e6b8ff"]:Xa(e)};function Cn(a){const t=o=>typeof o=="number"&&Number.isFinite(o)&&Math.abs(o)<1e5,e=(o,s)=>Array.isArray(o)&&o.length===s&&o.every(t);return!a||!Number.isInteger(a.R)||a.R<1||a.R>40?null:a.f==="emanacao"?a.blk&&t(a.blk.x)&&t(a.blk.y)&&Number.isInteger(a.blk.n)&&a.blk.n>0&&a.blk.n<20?{f:a.f,R:a.R,blk:{x:a.blk.x,y:a.blk.y,n:a.blk.n}}:null:a.f==="quadrado"?e(a.box,4)?{f:a.f,R:a.R,box:[a.box[0],a.box[1],a.R,a.R]}:null:a.f==="circulo"?e(a.o,2)?{f:a.f,R:a.R,o:a.o}:null:a.f!=="cone"&&a.f!=="reta"||!e(a.o,2)||!t(a.ang)?null:{f:a.f,R:a.R,o:a.o,ang:a.ang,...a.f==="reta"?{W:Number.isInteger(a.W)&&a.W>0&&a.W<20?a.W:1,lado:a.lado<0?-1:1}:{}}}const us=a=>{const[t,e,o]=ir(a);return{x:t,y:e,z:o}},Ln=(a,t,e,o)=>Object.entries({k:0,...a,ca:us(t[0]),cb:us(t[1]),prog:e,opac:o}).map(([s,n])=>({name:s,value:Array.isArray(n)?{x:n[0],y:n[1]}:n})),ps=(a,t)=>{const e=na(a,t);return{x:e.cx/t,y:e.cy/t,r:e.r/t,id:a.id}};async function Pc(a,t,e,o,s,n){if(s.efxv===!1||!On(t.k))return;const r=Array.isArray(t.alvos)?[...new Set(t.alvos)]:[],i=Cn(t.area),f=r.map(u=>e.get(u)).filter(Boolean).map(u=>ps(u,o));if(r.length&&!f.length&&!i)return;const l=vr(t.el,(H(a)||{}).mana);for(const[u,c]of Oc(t.k,ps(a,o),f,i,Sn))for(let p=0;p<c.length;p+=12)await $t(b.scene.local,c.slice(p,p+12).map(d=>{const h=_a().id(no()).name("Efeito criado").effectType("STANDALONE").blendMode("SRC_OVER").width(d.l*o).height(d.l*o).position({x:d.x*o,y:d.y*o}).layer(i&&d.sk!=="crv"?"DRAWING":"ATTACHMENT").locked(!0).disableHit(!0).sksl(Pn(d.sk)).uniforms(Ln(d.uni,l,0,1));return d.tok&&h.attachedTo(d.tok).disableAttachmentBehavior(["SCALE","ROTATION","COPY","LOCKED"]),{item:h.build()}}),u,s.qual==="desempenho",n)}function Sc(a,t,e,o,s,n){if(n.efxv!==!1)for(const r of e.efx||[]){if(!r.criado||!r.dirigido)continue;const i=t.id+":cr:"+r.id,f=On(r.k)?r.k:"";let l=Cn(r.area);if(l){l.f==="emanacao"&&(l={...l,blk:ta(t,s)});const d=Sn(l);a.push({id:i+":area",x:d.x*s,y:d.y*s,w:d.l*s,tipo:"aura",sksl:"cra-"+(f||"nevoa"),z:.2,camada:"DRAWING",uni:Ln({...d.uni},vr(r.el,e.mana),n.qual==="desempenho"?.5:-1,f?.8:.45)})}const u=Object.values(r.valores||{}),c=u.some(d=>d>0)||!u.length&&f==="forca",p=u.some(d=>d<0)||!u.length&&f==="fraco";for(const d of(Array.isArray(r.alvos)?r.alvos:[]).slice(0,64)){const h=o.get(d);if(!h)continue;const m=na(h,s),x=!l&&Object.hasOwn(yi,f),y=r.el||(e.mana||[])[0],q=x&&vi.includes(y);on(a,h,{elementais:q?[{id:r.id,k:f,el:y}]:[],curaVisual:x&&f==="cura",barreiraVisual:x&&f==="escudo"?y||"Neutro":"",positivo:c,negativo:p},m,n),f&&!l&&!q&&Ie(a,h,{mana:e.mana,efx:[{...r,criado:!x}]},m,n,0,i+":"+d)}}}let $n=[],Zo,S="PLAYER",G=150,sa=wi(),C=ws(),Bo={},ms={m:1.5,u:"m",d:1};const Da=new Map,ut=matchMedia("(pointer: coarse)"),xa=new Map;let qt=null,nt=[];const Ut=a=>(a.layer==="CHARACTER"||a.layer==="MOUNT"||a.layer==="PROP")&&a.metadata&&a.metadata[V];let Kt=new Map;function Cc(a,t,e){const o=new Map,s=[],n=b.player.id,r=new Map,i=new Map;for(const f of t)(f.visible||S==="GM")&&r.set(f.id,f);for(const f of a){const l=e.get(f.id),u=Aa(f,l,S,sa);if(u==="nada"||!f.visible&&S!=="GM")continue;const c=na(f,G),{hist:p,app:d,...h}=l,m=Ir(f,G,Zo),x=JSON.stringify([c,G,m,f.createdUserId,f.visible,h,d?.npc,d?.monstro]),y=Kt.get(f.id);if(x&&y?.chave===x){o.set(f.id,y),s.push(...y.itens),y.visual&&ns(s,f,y.visual,r,G,C,i,ba);continue}const q=s.length,v=c.r,w=v*C.esp,M=v*C.dist,z=M+w,k=Math.max(1,v*.014),O=ot(C.arco,40,170),I={tok:f.id,x:c.cx,y:c.cy,dx:c.cx-f.position.x,dy:c.cy-f.position.y},R=u==="pct"?"pct":u==="barra"?"barras":C.mostra,U=(J,ca,ua,g,j,A,N,T)=>{const $=g>0?ot(ua/g,0,1):0,E=Li(ua,g),D=C.ferida!==!1&&C.qual!=="desempenho"&&(J==="pv"||J==="pm")&&$>0?Math.max(0,1-2*$):0;if(s.push({...I,id:`${f.id}:${J}:f`,tipo:"barra",lado:ca,arco:O,ra:A,rb:N,fr:$,ritmo:D,cor:E==="critico"?Bc(j):j,opac:C.opac,bw:k,trilho:C.cores.trilho,borda:E==="vazio"&&J==="pm"?"#7a7f8c":C.cores.borda,z:2}),T&&R!=="barras"){const P=R==="pct"?Math.round($*100)+"%":T,F=v*.74,L=Math.min(v*.2*C.texto,F/(.72*P.length+.2));s.push({...I,id:`${f.id}:${J}:n`,tipo:"texto",txt:P,fs:L,w:F,lado:"c",px:(ca==="esq"?-1:1)*v*.6,py:N+v*.08,cor:Uc(j,.45),z:6})}};l.semPv||U("pv","esq",l.pv,l.pvm,C.cores.pv,M,z,`${l.pv}/${l.pvm}${l.pvt>0?" +"+l.pvt:""}`),As(f,l,S,sa,n)&&U("pm","dir",l.pm,l.pmm,C.cores.pm,M,z,`${l.pm}/${l.pmm}`);const K=w*.55,X=w*.25;l.pvt>0&&U("pvt","esq",Math.min(l.pvt,l.pvm||l.pvt),l.pvm||l.pvt,C.cores.pvt,z+X,z+X+K,"");const ea={esq:l.pvt>0?1:0,dir:0};if((l.rec||[]).forEach(J=>{if(!J||J.hab||!(J.m>0))return;if(l.besta&&J.id==="besta"){U("rbesta","dir",J.v,J.m,J.cor,M,z,J.v+"/"+J.m);return}const ca=J.lado==="esq"?"esq":"dir",ua=z+X+ea[ca]++*(K+X);U("r"+J.id,ca,J.v,J.m,J.cor||"#d8b25a",ua,ua+K,"")}),C.selos&&u==="tudo"){const J=(M+z)/2,ca=v*.17*C.texto,ua=Math.max(1,v*.018);if(zi(f,l,S,sa,n)){s.push({...I,id:`${f.id}:ca:e`,tipo:"escudo",s:ca,rm:J,borda:C.cores.borda,z:5});const N=String(l.ca),T=ca*Math.min(1.02,2.09/Math.max(1,N.length));s.push({...I,id:`${f.id}:ca:n`,tipo:"texto",txt:N,fs:T,lado:"c",px:0,py:J-ca*.075,cor:"#fff8ec",z:6})}const g=(l.cont||[]).map((N,T)=>({c:N,i:T})).filter(({c:N})=>N.tk!==!1).slice(0,5),j=v*.12*C.texto,A=2.35*j/J*180/Math.PI;g.forEach(({c:N,i:T},$)=>{const E=270+($-(g.length-1)/2)*A,[D,P]=_t(J,E);s.push({...I,id:`${f.id}:c${N.id}:e`,tipo:"forma",cmd:Wc(j,D,P),cor:Mi(N,T),borda:"#1a0a05",bw:ua,opac:.95,z:5}),s.push({...I,id:`${f.id}:c${N.id}:n`,tipo:"texto",txt:String(N.v),fs:j*1.05,lado:"c",px:D,py:P,cor:"#ffffff",z:6})})}ei(s,f,l,c,C,At),zs(l,S,sa)&&ri(s,f,l,c,C);const Y=Ai(l);on(s,f,Y,c,C),Fi(s,f,Y,c,C,At),si(s,f,Y,c,C,At);const ia=S==="GM"||da(f,l,S,n);ls(s,f,Er(l,m,ia),c,z+X+Math.max(ea.esq,ea.dir)*(K+X),C,ia),o.set(f.id,{chave:x,itens:s.slice(q),visual:Y.efx.length?Y:null}),Y.efx.length&&ns(s,f,Y,r,G,C,i,ba)}if(Zo.poeira.size)for(const f of r.values()){if(Ut(f)||f.layer==="PROP"||!Ir(f,G,Zo))continue;const l=na(f,G);ls(s,f,Er({},!0,!1),l,l.r,C,!1)}for(const f of a)r.has(f.id)&&Aa(f,e.get(f.id),S,sa)!=="nada"&&Sc(s,f,e.get(f.id),r,G,C);return Kt=o,C.areas&&nt.length&&Ci(s,{itens:nt,tokens:t,dpi:G,papel:S,fichas:e,enfeite:C.qual!=="desempenho"}),C.alvos&&xc(s,{vinc:Bo[je],tokens:t,dpi:G,papel:S}),s}const Uo=new Map;let Lc=0;function $c(a,t){for(const e of Uo.keys())t.has(e)||Uo.delete(e);for(const e of a){const o=t.get(e.id),s=Uo.get(e.id),n={pv:o.pv,pvt:o.pvt,pm:o.pm,h:Hc(o)};if(Uo.set(e.id,n),s&&Vc(e,o,s.h,n.h),!s||!C.flut)continue;const r=Aa(e,o,S,sa);if(r==="nada"||!e.visible&&S!=="GM")continue;const i=r==="pct"||r==="barra",f=n.pv+n.pvt-(s.pv+s.pvt),l=n.pm-s.pm;f&&it(e,i?f<0?"Dano!":"Cura!":`${f>0?"+":"−"}${Math.abs(f)} PV`,f<0?"#ff5a6a":"#5cf08e"),l&&As(e,o,S,sa,b.player.id)&&it(e,i?l<0?"Mana!":"+Mana":`${l>0?"+":"−"}${Math.abs(l)} PM`,l<0?"#6aa8ff":"#9fd0ff",f?1:0)}}function Hc(a){const t={};for(const e of[...a.rec||[],...a.cont||[]]){const o=e.hab&&ks(e.hab);o&&(t[e.id]={v:Number(e.v)||0,h:o,n:e.n,mx:e.m,ajuste:e.ajuste})}return t}function Vc(a,t,e,o){if(!e||C.efxv===!1)return;const s=Aa(a,t,S,sa);if(!(s==="nada"||!a.visible&&S!=="GM"))for(const[n,r]of Object.entries(o)){const i=e[n];if(!i||i.ajuste!==r.ajuste||!(r.v<i.v))continue;const f=js(t,r.h);rt(a,{...f,n:te(t,r.h)},new Map,G,C).catch(console.warn),Un(a,{classe:lo(te(t,r.h)),k:f.k,el:f.el,mana:t.mana,n:`${/^pal-/.test(r.h.id)?te(t,r.h):r.h.b||r.h.n}${r.mx!=null&&s==="tudo"?` ${r.v}/${r.mx}`:""}`})}}const qa=new Map;function Ko(a){for(const t of a)qa.set(t.id,t)}function Jt(a,t,e){const o=a.map(s=>qa.get(s));return b.scene.local.updateItems(o.every(Boolean)?o:a,t,e)}const Mo=new Map;function Dc(a){return new Promise((t,e)=>{Mo.size||queueMicrotask(async()=>{const o=[...Mo.values()];if(Mo.clear(),!o.length)return;const s=o.map(n=>n.it);Ko(s);try{await b.scene.local.addItems(s),o.forEach(n=>n.ok())}catch(n){o.forEach(r=>{qa.delete(r.it.id),r.erro(n)})}}),Mo.set(a.id,{it:a,ok:t,erro:e})})}function Hn(a){qa.delete(a);const t=Mo.get(a);if(t){Mo.delete(a),t.ok();return}b.scene.local.deleteItems([a]).catch(()=>{})}const or=[];let tr=!1;async function Fc(){Vn=performance.now();const a=or.splice(0),t=[...new Set(a.flatMap(e=>e.ids))];try{await Jt(t,e=>{const o=new Map(e.map(s=>[s.id,s]));for(const s of a)s.aplicar(s.ids.map(n=>o.get(n)).filter(Boolean))},a.every(e=>e.rapido)),a.forEach(e=>e.ok())}catch(e){a.forEach(o=>o.falha(e))}finally{tr=!1,or.length&&Dn()}}let Vn=-1/0;function Dn(){tr||(tr=!0,setTimeout(Fc,Math.max(0,1e3/30-(performance.now()-Vn))))}function ae(a,t,e){return ut.matches?new Promise((o,s)=>{or.push({ids:a,aplicar:t,rapido:e,ok:o,falha:s}),Dn()}):Jt(a,t,e)}let Ga=0;const uo=new Set;function Gc(){Ga++;for(const a of uo)clearInterval(a);uo.clear(),vo.clear();for(const a of Qo.values())clearInterval(a);Qo.clear(),qo.clear()}const vo=new Map;async function it(a,t,e,o=0,s=!1){if(!C.flut)return;const n=Ga,r=na(a,G),i=r.r*(s?.34:.28)*C.texto,f=i*8,l=i*1.4,u=vo.get(a.id)||0;vo.set(a.id,u+1);const c=`${Na}/f${++Lc}`,p=r.cy-r.r*1.62-Math.max(o,u)*l*.95,d=at().id(c).name("Almas Impuras").attachedTo(a.id).layer("ATTACHMENT").locked(!0).disableHit(!0).disableAutoZIndex(!0).zIndex(30).disableAttachmentBehavior(["SCALE","ROTATION","COPY","LOCKED"]).metadata({[sr+"/f"]:1}).plainText(t).textType("PLAIN").width(f).height(l).fontSize(i).fontWeight(800).textAlign("CENTER").textAlignVertical("MIDDLE").fillColor(e).strokeColor("#000000").strokeOpacity(.9).strokeWidth(Math.max(1,i*.12)).padding(0).position({x:r.cx-f/2,y:p-l/2}).build();let h;const m=()=>{if(n!==Ga)return;uo.delete(h);const M=vo.get(a.id);M>1?vo.set(a.id,M-1):vo.delete(a.id),Hn(c)};try{await Dc(d)}catch{return m()}if(n!==Ga)return;if(C.qual==="desempenho")return h=setTimeout(m,1300),uo.add(h),h;const x=C.qual==="alta"?1500:1100,y=ut.matches?100:C.qual==="alta"?40:100,q=performance.now(),v=r.r*.5;let w=!1;h=setInterval(async()=>{if(w)return;w=!0;const M=Math.min(1,(performance.now()-q)/x),z=1-Math.pow(1-M,2),k=M<.6?1:1-(M-.6)/.4;await ae([c],O=>O.forEach(I=>{I.position={x:r.cx-f/2,y:p-l/2-v*z},I.text.style.fillOpacity=k,I.text.style.strokeOpacity=.9*k}),M<1).catch(()=>{}),w=!1,M>=1&&(clearInterval(h),m())},y),uo.add(h)}const eo=(a,t)=>(t.tok?a.attachedTo(t.tok):a).id(t.id).name("Almas Impuras").position({x:t.x,y:t.y}).layer(t.camada||"ATTACHMENT").locked(!0).disableHit(!0).disableAutoZIndex(!0).zIndex(t.z).visible(!0).disableAttachmentBehavior(["SCALE","ROTATION","COPY","LOCKED"]).metadata({[sr]:{tok:t.tok}}),Wc=(a,t,e)=>Array.from({length:24},(o,s)=>{const[n,r]=_t(a,s*15);return[s?B.LINE:B.MOVE,t+n,e+r]}).concat([[B.CLOSE]]);function Tt(a,t){if(a.tipo==="texto"&&a.lado==="c"){const o=a.w||a.fs*4,s=a.fs*1.4;return eo(at(),a).plainText(a.txt).textType("PLAIN").width(o).height(s).fontSize(a.fs).fontWeight(700).textAlign("CENTER").textAlignVertical("MIDDLE").fillColor(a.cor).strokeColor("#000000").strokeOpacity(.8).strokeWidth(Math.max(1,a.fs*.1)).padding(0).position({x:a.x+a.px-o/2,y:a.y+a.py-s/2}).build()}if(a.tipo==="texto"){const o=a.fs*6,s=a.fs*1.5;return eo(at(),a).plainText(a.txt).textType("PLAIN").width(o).height(s).fontSize(a.fs).fontWeight(700).textAlign(a.lado==="esq"?"RIGHT":"LEFT").textAlignVertical("TOP").fillColor(a.cor).strokeColor("#000000").strokeOpacity(.85).strokeWidth(Math.max(1,a.fs*.12)).padding(0).position({x:a.x+a.px-(a.lado==="esq"?o:0),y:a.y+a.py}).build()}if(a.tipo==="barra"||a.tipo==="escudo"){const o=a.tipo==="barra",s=o?uc(a,t):pc(a);return eo(_a(),a).effectType("STANDALONE").blendMode("SRC_OVER").width(s.w).height(s.h).position({x:s.x,y:s.y}).sksl(o?kn(a):cc).uniforms(s.uni).build()}if(a.tipo==="aura")return eo(_a(),a).effectType("STANDALONE").width(a.w).height(a.h??a.w).sksl(Tc(a.sksl)?Pn(a.sksl):lo(a.sksl)?Le(a.sksl,!0):Ml[a.sksl]||nf[a.sksl]||Yl[a.sksl]||Zt[a.sksl]||ct[a.sksl]||sn[a.sksl]||De[a.sksl]||ft[a.sksl]||{[Qa]:Fl,[Xt]:Kl,tornozelos:Bl,poeira:rc,asas:ii,efx:Is,divina:Ns,ferida:ni}[a.sksl]||Gi).uniforms(a.uni).build();if(a.tipo==="img"){const o=a.tam/G;return eo(gs({width:128,height:128,url:new URL(a.url,location.href).href,mime:"image/png"},{dpi:128,offset:{x:64,y:64}}),a).position({x:a.x+a.px,y:a.y+a.py}).scale({x:o,y:o}).build()}const e=eo(Io(),a);if(a.tipo==="linha")return e.commands(a.cmd).fillOpacity(0).strokeColor(a.cor).strokeOpacity(.9).strokeWidth(a.w).strokeDash(a.dash||[]).build();if(a.tipo==="forma")return e.commands(a.cmd).fillColor(a.cor).fillOpacity(a.opac).strokeColor(a.borda).strokeOpacity(1).strokeWidth(a.bw).build();throw new Error("Desenho desconhecido "+a.tipo)}const Bc=a=>{const t=parseInt(a.slice(1),16),e=o=>Math.min(255,(t>>o&255)+50);return"#"+(e(16)<<16|e(8)<<8|e(0)).toString(16).padStart(6,"0")},Uc=(a,t)=>{const e=parseInt(a.slice(1),16),o=s=>Math.round((e>>s&255)*(1-t)+255*t);return"#"+(o(16)<<16|o(8)<<8|o(0)).toString(16).padStart(6,"0")},ye=new WeakMap;function Kc(a){if(!ye.has(a)){const t=a.dx!==void 0;ye.set(a,JSON.stringify(t?{...a,x:a.dx,y:a.dy}:a))}return ye.get(a)}let ve=!1,qe=!1;const za=new Map;let Ao,wt,Ho,Ot=!1;function lt(){xa.clear(),qr([]),Ot=!1,Kt.clear(),za.clear(),qa.clear()}const Jc=Ol(b,()=>S),_c=Pf(b,()=>S),ba=new Map,er=new Set;let Ya;function Xc(a,t){const e=Za(a,t);function o(s){return s.some(n=>n.id===e)||!s.find(n=>n.id===a)?.metadata?.[V]?.efx?.some(n=>n.id===t)}if(!(Ya&&o(Ya)))return new Promise(s=>{const n=b.scene.items.onChange(f=>{o(f)&&i()}),r=setTimeout(i,1200);function i(){clearTimeout(r),n(),s()}Ya||b.scene.items.getItems([e,a]).then(f=>{o(f)&&i()}).catch(i)})}function Yc(a,t){if(!(ba.get(a)!==t||t.signal.aborted))return ba.delete(a),new Promise(e=>{er.add(e),La(Ao||Ya)})}let ro;const Fn=a=>a===Q||Object.hasOwn(Ro,a)||Object.hasOwn(ct,a)||a===Qa||a===ao||a===la||Vo(a)||Object.hasOwn(Zt,a);function Gn(a){Jc(a);const t=new Map;let e,o;function s(n,r,i,f=!1,l){if(C.efxv===!1||!n?.metadata?.[V]||!n.visible&&S!=="GM"||Aa(n,H(n),S,sa)==="nada")return;e??(e=new Map(a.filter(c=>c.visible||S==="GM").map(c=>[c.id,c])));const u=r.n===Q?"encerrarNatureza":Object.hasOwn(Ro,r.n)?"encerrarLuz":Object.hasOwn(ct,r.n)?"encerrarTrevas":r.n===ao?"encerrarFogo":r.n===Qa?"encerrarVeloz":"encerrarTerra";return rt(n,{...r,[u]:f},e,G,C,i,l)}for(const n of a)for(const r of n.metadata?.[V]?.efx||[]){if(!Fn(r.n))continue;const i=n.id+":conj:"+r.id;if(r.n===la&&r.alvos?.[0]){o??(o=new Map(a.map(d=>[d.id,d])));const p=o.get(r.alvos[0]);if(mr(p)){_c(n,r,!p).catch(console.warn);continue}}let f;if(r.espirito&&r.n===Q){o??(o=new Map(a.map(d=>[d.id,d])));const p=o.get(r.espirito);if(p&&(p.visible||S==="GM")){const{cx:d,cy:h,r:m}=na(p,G);f={x:d,y:h,r:m}}}if(t.set(i,{tok:n.id,e:r,ultimo:f}),!ro||ro.has(i)){ba.has(i)&&r.n===Ma&&ro?.get(i)?.e.laminas!==r.laminas&&(ba.get(i).abort(),ba.delete(i));continue}const l=new AbortController,u=Vo(r.n)?void 0:()=>Yc(i,l),c=s(n,r,l.signal,!1,u);c&&(ba.set(i,l),Vo(r.n)&&(l.inicio=performance.now()),c.catch(console.warn).finally(()=>{ba.get(i)===l&&(ba.delete(i),Vo(r.n)||La())}))}if(ro){for(const[n,{tok:r,e:i,ultimo:f}]of ro)if(!t.has(n)){if(ba.get(n)?.abort(),ba.delete(n),i.n===Q&&i.espirito){f&&s(a.find(l=>l.id===r),{...i,alvos:[],pontos:[f]},void 0,!0)?.catch(console.warn);continue}i.n!==Ma&&!Vo(i.n)&&s(a.find(l=>l.id===r),i,void 0,!0)?.catch(console.warn)}}ro=t}const Wn=df();let ds=Promise.resolve();async function Zc({t:a,e:t,alvo:e}){const o=b.player.id;if(!da(a,H(a),S,o)||t.por!==o&&(S!=="GM"||(await b.party.getPlayers()).some(r=>r.id===t.por||r.role==="GM"&&r.id<o)))return;let s=!1;await b.scene.items.updateItems([a.id],n=>{const r=n[0],i=H(r);if(!i||!da(r,i,S,o))return;const f=(i.efx||[]).filter(l=>l.id!==t.id||l.n!==t.n||l.alvos?.[0]!==e.id);f.length!==(i.efx||[]).length&&(r.metadata[V].efx=f,s=!0)}),s&&await b.broadcast.sendMessage(Ka,{tok:a.id,id:t.id,n:t.n,alvos:[e.id],mira:!0,espinhos:!0},{destination:"ALL"})}function Bn(a){const{disparos:t,fins:e}=Wn(a);for(const o of t)ds=ds.then(()=>Zc(o)).catch(console.warn);for(const{t:o,e:s}of e)(o.visible||S==="GM")&&Aa(o,H(o),S,sa)!=="nada"&&rt(o,{...s,encerrarAgua:!0},new Map,G,C).catch(console.warn)}async function La(a){if(a?Ao=a:Kt.clear(),ve){qe=!0;return}ve=!0;try{do{if(qe=!1,!Ot&&!await b.scene.isReady()){lt();continue}const t=Ao;Ao=null;const e=m=>m.layer==="CHARACTER"||m.layer==="MOUNT"||m.layer==="PROP",o=t||await b.scene.items.getItems(),s=o.filter(e);t||(Ao||(Ya=void 0),Bn(s),Gn(s)),rl(s,S).catch(console.warn);const n=s.filter(Ut),r=ic(b,n,S);r&&await r;const i=new Map;for(const m of n)i.set(m.id,H(m));$n=s.filter(m=>(m.visible||S==="GM")&&(m.layer!=="PROP"||Ut(m))).map(m=>{const x=i.get(m.id);return{...ta(m,G),token:m,id:m.id,z:x&&Aa(m,x,S,sa)!=="nada"?ai(x):0}});const f=m=>!!m.metadata?.[Ct];nt=o.filter(f),Zo=oi([...n,...nt],G,S==="GM"),$c(n,i);const l=Cc(n,s,i),u=new Map;for(const m of l)u.set(m.id,m);if(!Ot||!t){const m=await b.scene.local.getItems(q=>q.metadata?.[sr]),x=new Set(m.map(q=>q.id));for(const q of za.keys())x.has(q)||(za.delete(q),qa.delete(q),Da.delete(q));const y=m.filter(q=>q.type==="PATH"&&["barra","escudo"].includes(u.get(q.id)?.tipo));if(y.length){await b.scene.local.deleteItems(y.map(q=>q.id));for(const q of y)za.delete(q.id),x.delete(q.id),qa.delete(q.id)}Ko(m.filter(q=>x.has(q.id)));for(const q of x)za.has(q)||za.set(q,null);Ot=!0}const c=[...za.keys()].filter(m=>!u.has(m)&&!qo.has(m)).filter(m=>!m.endsWith(":aura")||C.qual==="desempenho"?!0:(qo.add(m),we(m,1,0,()=>{qo.delete(m),za.delete(m),Hn(m)}),!1)),p=[],d=[];for(const m of l){const x=Kc(m);za.has(m.id)?qo.has(m.id)?(qo.delete(m.id),we(m.id,.3,1)):za.get(m.id)!==x&&d.push(m):p.push(m),za.set(m.id,x)}if(c.forEach(m=>{xa.delete(m),za.delete(m),qa.delete(m),Da.delete(m)}),c.length&&await b.scene.local.deleteItems(c),p.length){const m=p.map(x=>{const y=Tt(x);return x.id.endsWith(":aura")&&(y.uniforms=y.uniforms.map(q=>q.name==="ativ"?{...q,value:0}:q)),x.fissura&&ba.has(x.fissura)&&(y.uniforms=y.uniforms.map(q=>q.name==="aberta"?{...q,value:0}:q)),y});await b.scene.local.addItems(m),Ko(m),p.forEach((x,y)=>{if(!x.fissura||!m[y].uniforms.some(v=>v.name==="aberta"&&!v.value))return;const q=ba.get(x.fissura)?.inicio;setTimeout(()=>{qa.get(x.id)===m[y]&&ae([x.id],v=>{for(const w of v)w.uniforms.find(M=>M.name==="aberta").value=1},!1).catch(console.warn)},Math.max(0,(q??0)+x.atraso-performance.now()))}),p.filter(x=>x.id.endsWith(":aura")).forEach(x=>we(x.id,0,1)),p.forEach(x=>x.tipo==="barra"&&Da.set(x.id,x.fr))}const h=d.filter(m=>m.tipo==="barra"&&qa.has(m.id)&&qa.get(m.id).sksl!==kn(m));if(h.length){const m=h.map(x=>Tt(x,Da.get(x.id)??x.fr));h.forEach(x=>xa.delete(x.id)),await Promise.all([b.scene.local.deleteItems(m.map(x=>x.id)),b.scene.local.addItems(m)]),Ko(m)}if(d.length){const m=d.filter(x=>x.tipo!=="barra"||!Qc(x));if(m.length){const x=new Map(m.map(w=>[w.id,Tt(w)])),y=[...x.keys()],q=y.filter(w=>w.startsWith("P")),v=y.filter(w=>!w.startsWith("P"));v.length&&await Jt(v,w=>w.forEach(M=>hs(M,x.get(M.id)))),q.length&&await Jt(q,w=>w.forEach(M=>hs(M,x.get(M.id))),!0),Ko(x.values())}}qr(l)}while(qe)}catch(t){lt(),console.warn("[Almas Impuras] barras:",t)}ve=!1;for(const t of er)t();er.clear()}function hs(a,t){a.position=t.position,a.zIndex=t.zIndex,a.visible=t.visible,t.commands&&(a.commands=t.commands,a.style=t.style),t.text&&(a.text=t.text),t.image&&(a.image=t.image,a.scale=t.scale),t.uniforms&&(a.uniforms=t.uniforms,a.width=t.width,a.height=t.height)}async function Un(a,t){const e=na(a,G),o=Xa(t.el,t.mana);if(t.n&&it(a,String(t.n).slice(0,24),o[1],0,!0),C.qual==="desempenho"||t.classe||lo(t.n))return;const s=e.r*1.7,n=`${Na}/fxi:${a.id}:${Date.now()}`,r=eo(_a(),{tok:a.id,id:n,x:e.cx-s,y:e.cy-s,z:.4}).effectType("STANDALONE").width(2*s).height(2*s).sksl(Ii(t.k)==="divina"?Ns:Is).uniforms(Ei(t.k,o,0,e.r/s,1)).build(),i=Ga;r.metadata={};try{await b.scene.local.addItems([r])}catch{return}if(i!==Ga)return;const f=performance.now(),l=C.qual==="alta"?40:80,u=setInterval(()=>{const c=ot((performance.now()-f)/Ri,0,1);b.scene.local.updateItems([n],p=>p.forEach(d=>{d.uniforms=d.uniforms.map(h=>h.name==="prog"?{...h,value:c}:h)}),c<1).catch(()=>{}),c>=1&&(clearInterval(u),uo.delete(u),b.scene.local.deleteItems([n]).catch(()=>{}))},l);uo.add(u)}const Qo=new Map;function we(a,t,e,o){if(clearInterval(Qo.get(a)),C.qual==="desempenho"){o&&o();return}const s=performance.now(),n=900,r=setInterval(()=>{const i=ot((performance.now()-s)/n,0,1),f=t+(e-t)*(1-Math.pow(1-i,3));b.scene.local.updateItems([a],l=>l.forEach(u=>{u.uniforms&&(u.uniforms=u.uniforms.map(c=>c.name==="ativ"?{...c,value:f}:c))}),i<1).catch(()=>{}),i>=1&&(clearInterval(r),Qo.delete(a),o&&o())},50);Qo.set(a,r)}const qo=new Set;let rr=null;function Qc(a){const t=Da.get(a.id);if(xa.delete(a.id),t==null||t===a.fr)return Da.set(a.id,a.fr),!1;const e=C.qual==="alta";return xa.set(a.id,{p:a,de:t,inicio:performance.now(),dur:e?480:C.qual==="equilibrado"?360:280,rastro:e&&t>a.fr,base:Tt(a,t),primeiro:!0}),rr===null&&(rr=setTimeout(Kn,0)),!0}async function a1(a){const t=new Map(a.map(s=>[s.id,s])),o=(await b.scene.local.getItems([...t.keys()])).filter(s=>{const n=t.get(s.id);if(!n||qa.get(s.id)!==n||xa.has(s.id))return!1;const r=s.uniforms?.find(f=>f.name==="nivel")?.value,i=n.uniforms.find(f=>f.name==="nivel").value;return!r||Math.abs(r.x-i.x)>1e-6||r.z!==0});o.length&&await b.scene.local.updateItems(o,s=>{for(const n of s)n.uniforms=t.get(n.id).uniforms},!1)}async function Kn(){const a=performance.now(),t=[...xa.keys()],e=Ga,o=t.every(n=>{const r=xa.get(n);return!r.repetir&&a-r.inicio<r.dur}),s=[];try{t.length&&await ae(t,r=>{if(e!==Ga)return;const i=performance.now();for(const f of r){const l=xa.get(f.id);if(!l)continue;const{p:u,de:c,base:p}=l,d=ot((i-l.inicio)/l.dur,0,1),h=d===1?u.fr:u.fr+(c-u.fr)*(1-d)**3,m=p.uniforms.slice(0,3);m.push(jn(h,d===1?h:c,l.rastro?.85*(1-d):0)),l.primeiro&&(f.position=p.position,f.width=p.width,f.height=p.height),f.uniforms=m,s.push({a:l,fr:h,u:m,fim:d===1&&!o})}},o);const n=[];for(const{a:r,fr:i,u:f,fim:l}of s){const u=r.p.id;xa.get(u)===r&&((r.primeiro||l)&&qa.set(u,{...r.base,uniforms:f}),r.primeiro=!1,r.repetir=!1,Da.set(u,i),l&&(xa.delete(u),n.push(qa.get(u))))}n.length&&a1(n).catch(r=>console.warn("[Almas Impuras] fim das barras",r))}catch(n){if(e!==Ga)return;for(const{a:r}of s){const i=r.p.id;if(xa.get(i)===r){if(!r.repetir){r.repetir=!0;continue}xa.delete(i),Da.delete(i),za.set(i,null)}}s.length||lt(),console.warn("[Almas Impuras] transição",n)}finally{const n=ut.matches?1:C.qual==="alta"?33:50;rr=xa.size?setTimeout(Kn,Math.max(1,n-(performance.now()-a))):null}}let zt=new Map,ze=!1;function qr(a){if(zt=new Map(a.filter(t=>t.pulsa&&C.qual==="alta").map(t=>[t.id,t])),!zt.size){clearInterval(qt),qt=null;return}qt===null&&(qt=setInterval(async()=>{if(ze)return;ze=!0;const t=performance.now();try{await ae([...zt.keys()],e=>{for(const o of e)zt.get(o.id)&&(o.style.fillOpacity=.4+.25*Math.sin(t*2*Math.PI/3200))},!0)}catch{}finally{ze=!1}},ut.matches?270:120))}const Jn=a=>new URL(a,location.href).href;let xs=0;async function _n(a){a!==xs&&(xs=a,await b.contextMenu.create({id:Na+"/painel",icons:[{icon:Jn("icone.svg"),label:"Almas Impuras",filter:{every:[{key:["metadata",V],value:void 0,operator:"!="}]}}],embed:{url:Mt("painel.html"),height:a}}))}let Pt;async function bs(a,t){try{a!==void 0&&(Pt=a),Pt??(Pt=await b.player.getSelection()||[]);const e=Pt[0],o=e?t?t.find(i=>i.id===e):(await b.scene.items.getItems([e]))[0]:null,s=o&&H(o);if(!s)return;const n=da(o,s,S,b.player.id),r=Aa(o,s,S,sa);await _n(Ms(s,n,(r==="pct"||r==="barra")&&!n,n?Ne(s).length:0,n?ti(s):0))}catch{}}async function o1(){await _n(Ms(Me(),!0,!1)),await b.contextMenu.create({id:Na+"/ativar",icons:[{icon:Jn("icone.svg"),label:"Ativar ficha de Almas Impuras",filter:{every:[{key:"type",value:"IMAGE"},{key:"layer",value:"MAP",operator:"!="},{key:["metadata",V],value:void 0}],permissions:["UPDATE"]}}],async onClick(a){await b.scene.items.updateItems(a.items.map(t=>t.id),t=>t.forEach(e=>{e.metadata[V]||(e.metadata[V]=Me())})),b.notification.show("Ficha de Almas Impuras ativada. Toque de novo no token para abrir o painel.","SUCCESS")}})}async function t1(a){const t=(a||[]).filter(e=>e.metadata&&e.metadata[Ct]&&(S==="GM"||e.metadata[Ct].por===b.player.id)&&Pi(e,G));t.length&&await b.scene.items.updateItems(t.map(e=>e.id),e=>e.forEach(o=>Si(o,G))).catch(()=>{})}b.onReady(async()=>{S=await b.player.getRole(),await o1(),gc(),zc();const a=r=>{sa=St(r)};a(await b.room.getMetadata()),b.room.onMetadataChange(r=>{const i=JSON.stringify(sa);a(r),JSON.stringify(sa)!==i&&La()}),b.player.onChange(async r=>{r.role!==S&&(S=r.role,La()),bs(r.selection)});const t=async()=>{try{const r=await b.scene.grid.getScale();ms={m:r.parsed.multiplier,u:r.parsed.unit,d:r.parsed.digits}}catch{}},e=sl(b,{tag:Na+"/efxaura/desenho",prefixo:Na+"/efxaura:",de:r=>{const i=r.metadata?.[V];return!i||C.efxv===!1||Aa(r,H(r),S,sa)==="nada"?null:tl(i)}});e.papel=S;const o=async r=>{r?(e.dpi=await b.scene.grid.getDpi(),e.papel=S,e.limpa().then(()=>e.aplica()).catch(console.warn)):e.feitos.clear(),r||(Ya=void 0,ro=void 0,ba.clear(),Wn([]),Gc(),cl(),Pt=void 0),r?(G=await b.scene.grid.getDpi(),await t(),Bo=await b.scene.getMetadata(),La(),b.scene.items.getItems().then(i=>{s(i,S,G),n(i,S,G)}).catch(()=>{}),S==="GM"&&Bo[Pr]&&b.scene.setMetadata({[Pr]:void 0}).catch(()=>{})):(clearTimeout(Ho),Ho=wt=Ao=null,xa.clear(),qr([]),lt(),Da.clear(),Uo.clear())};b.scene.onMetadataChange(r=>{const i=JSON.stringify(Bo[je]);Bo=r,JSON.stringify(r[je])!==i&&La()}),b.broadcast.onMessage(qi,async({data:r})=>{if(!r||!r.tok)return;const i=(await b.scene.items.getItems([r.tok]))[0];if(!i)return;const f=H(i);f&&Aa(i,f,S,sa)==="nada"||!i.visible&&S!=="GM"||f&&!zs(f,S,sa)&&/contra a morte/i.test(r.txt)||it(i,String(r.txt).slice(0,24),r.cor||"#f4d77a",0,!0)}),b.broadcast.onMessage(Ka,async({data:r})=>{if(!r||!r.tok||C.efxv===!1||!r.criado&&r.mira&&Fn(r.n)&&r.r>0&&!r.lamina)return;const i=(await b.scene.items.getItems([r.tok]))[0];if(!i)return;const f=H(i);if(!(f&&Aa(i,f,S,sa)==="nada")&&!(!i.visible&&S!=="GM")){if(r.criado){const l=Array.isArray(r.alvos)?r.alvos.filter(c=>typeof c=="string").slice(0,64):[],u=l.length?await b.scene.items.getItems([...new Set(l)]):[];return r.n&&it(i,String(r.n).slice(0,24),vr(r.el,r.mana)[1],0,!0),Pc(i,{...r,alvos:l},new Map(u.filter(c=>c.visible||S==="GM").map(c=>[c.id,c])),G,C).catch(console.warn)}if(r.mira){const l=Array.isArray(r.alvos)?r.alvos.filter(d=>typeof d=="string").slice(0,64):[];r.n==="Flecha de Sangue"&&typeof r.ferido=="string"&&l.push(r.ferido);const u=l.length?await b.scene.items.getItems([...new Set(l)]):[],c=new Map(u.filter(d=>d.visible||S==="GM").map(d=>[d.id,d])),p=r.n===pa&&r.id&&r.r>0&&!r.fase;return rt(i,{...r,alvos:l},c,G,C,void 0,p?()=>Xc(i.id,r.id):void 0).catch(console.warn)}rt(i,r,new Map,G,C).catch(console.warn),Un(i,r)}}),setInterval(async()=>{const r=Date.now(),i=nt.filter(f=>{const l=f.metadata[Ct];return l.ate&&l.ate<r&&(l.por===b.player.id||S==="GM")});i.length&&b.scene.items.deleteItems(i.map(f=>f.id)).catch(console.warn)},5e3),Qn({terreno:()=>Zo,dpi:()=>G,blocos:()=>$n,podeMover:r=>da(r,H(r),S,b.player.id)}),hl({papel:()=>S,dpi:()=>G,cfg:()=>C,itens:()=>Ya||[]}).catch(console.warn),_f({papel:()=>S,dpi:()=>G}),nl({papel:()=>S,dpi:()=>G,escala:()=>ms}),b.scene.onReadyChange(o),b.scene.grid.onChange(async r=>{r&&r.dpi&&r.dpi!==G&&(G=r.dpi,e.dpi=G,e.aplica()),await t(),La()});const s=Hf(),n=Gf();b.scene.items.onChange(r=>{if(Ya=r,e.papel=S,e.aplica(r),s(r,S,G),n(r,S,G),Bn(r),Gn(r),Wt(r.filter(Ut)),wc(r),t1(r),bs(void 0,r),!ut.matches)return La(r);wt=r,Ho||(Ho=setTimeout(()=>{Ho=null,La(wt),wt=null},16))}),window.addEventListener("storage",r=>{r.key==="ai-obr:cfg"&&(C=ws(),lt(),La())}),await b.scene.isReady()&&o(!0)});
