import{e as so,T as co,w as lo,c as fo,q as uo}from"./habilidades-BSeWmRBE.js";import{o as po,W as ro,M as U,I as mo,a5 as io}from"./comum-T358BK7W.js";import{j as ho}from"./app-ficha-DqwuUtdO.js";import{O as A,C as z,a as Y,b as xo}from"./obr-sdk-C93lQ-sK.js";import{A as vo,p as yo,h as bo}from"./condicoes-5eZf6e3g.js";import{A as go,C as F,c as Mo,t as _,b as wo,d as ko}from"./areas-QNGbTfbD.js";const zo=6,Ao=()=>{try{return JSON.parse(localStorage.getItem("ai-obr:efxpre"))||[]}catch{return[]}};function Eo(o,a,n=Ao()){const t=String(a),d=t.slice(2),v=(r,l,i,u)=>({k:t,n:r,el:l||"",cor:fo(l,o.mana)[0],attr:i,v:u});if(t.startsWith("n:")){const r=so(d);return r&&po(o,r.n)?v(r.n,r.el,"data-efn",r.n):null}if(t.startsWith("t:")){const r=[...co,...lo].find(l=>l.id===d);return r?v(r.n,"","data-eft",r.id):null}const f=t.startsWith("a:")?o.app?.efc:t.startsWith("p:")?n:null,c=Array.isArray(f)&&ho(f.find(r=>r?.id===d));return c?v(c.n,c.el,t[0]==="a"?"data-efa":"data-efp",c.id):null}const To=(o,a)=>(Array.isArray(o?.rap)?o.rap:[]).slice(0,zo).map(n=>Eo(o,n,a)).filter(Boolean),qo=o=>!(o.rap||[]).length&&!!o.app&&!o.app.monstro&&!!((o.app.mag||[]).length||(o.app.efc||[]).length),_o=o=>qo(o)?-1:Math.ceil(To(o).length/2);let L=null,Io=0;const B=new Map;function Ro(){if(L!==null)return L;try{L=new Worker(new URL(""+new URL("relogio-worker-DyyiolNV.js",import.meta.url).href,import.meta.url)),L.onmessage=({data:o})=>B.get(o)?.(),L.onerror=()=>{L=!1}}catch{L=!1}return L}function C(o,a){const n=++Io;let t=!1;const d=()=>{t=!0,B.delete(n),clearTimeout(f)},v=()=>{t||(d(),a())};B.set(n,v);const f=setTimeout(v,o);if(typeof Worker<"u"){const c=Ro();c&&c.postMessage({id:n,ms:o})}return d}function So(o){const a=o.area;if(ro(o.n)&&(a?.f==="reta"||a?.f==="cone")&&Array.isArray(a.o)&&a.o.length===2&&a.o.every(Number.isFinite)&&Number.isFinite(a.ang))return{f:a.f,R:o.tamanho>0&&o.tamanho<=60?Math.max(1,Math.round(o.tamanho/1.5)):a.f==="cone"?3:o.n==="Fissura II"?6:4,o:a.o,ang:a.ang}}function Bo(o,a,n=!1){const t=new Set,d=new Set,v=new Set,f=new Set,c=(r,l)=>{for(const i of l)r.add(i)};for(const r of o){if(r.visible===!1&&!n)continue;const l=r.metadata?.[go];l&&(!l.ate||l.ate>Date.now())&&(ro(l.n)?c(t,F(r,a)):l.terreno==="natural"?c(v,F(r,a)):l.terreno==="dificil"&&c(d,F(r,a))),r.metadata?.[U]?.temporarios?.some(i=>i.origem&&i.n==="Passos do Vento")&&f.add(r.id);for(const i of r.metadata?.[U]?.efx||[]){const u=So(i);u&&c(t,Mo(u).map(h=>h.join(","))),!i.dirigido&&i.n==="Passos do Vento"&&c(f,i.alvos?.length?i.alvos:[r.id])}}return c(d,t),{poeira:t,dificil:d,natural:v,vento:f}}const Ko=(o,a,n)=>!!(o&&n?.poeira.size&&_(n.poeira,wo(o,a)));function Go(o,a,n){if(!a)return o;const t=(o.cond||[]).filter(d=>n||!d.s);return t.some(d=>d.id==="cego")||t.push({id:"cego",auto:!0,o:"Fissura",r:0}),{...o,cond:t,poeira:!0}}function Oo(o,a,n,t,d=1){if(!t||!t.dificil.size&&!t.natural.size||t.vento.has(a.id)||a.z||n.z)return 0;const v=a.token?.metadata?.[U]||{},f=t.natural.size&&uo(v).cacador>=4&&!!v.predileto,c=o.u-o.x,r=o.v-o.y,l=Math.max(Math.abs(c),Math.abs(r));let i=o.x,u=o.y,h=0,M=0;for(let y=1;y<=l;y++){const k=Math.round(o.x+c*y/l),b=Math.round(o.y+r*y/l),g=k!==i&&b!==u,T=g?1+M++%2:1;i=k,u=b;const q={x:i,y:u,n:d};(_(t.dificil,q)||!f&&_(t.natural,q))&&(h+=(g?3:2)-T)}return h}const P=mo+"/regua",K=P+"/metros",G=o=>String(o*1.5).replace(".",",")+" m",Do=o=>Math.max(0,Math.round(Number(o?.alturaQ)||0));function oo(o,a,n){const t=Math.max(o[n],Math.min(a[n],o[n]+o.n-1));return[t,Math.max(a[n],Math.min(t,a[n]+a.n-1))]}function ao(o,a,n,t=1){const[d,v]=oo(o,a,"x"),[f,c]=oo(o,a,"y"),r=a.z-o.z,[l,i]=[Math.abs(v-d),Math.abs(c-f),Math.abs(r)].sort((M,y)=>y-M),u=ko(l,i),h={x:d,y:f,u:v,v:c,distancia:u,custo:u+Math.max(0,r)};return h.custo+=Oo(h,o,a,n,t),h}function to({distancia:o,custo:a},n,{x:t,y:d},{x:v,y:f},c=K){const r=G(o)+(a>o?"  ·  Custo "+G(a):""),l=z.MOVE,i=z.LINE,u=[[l,t,d],[i,v,f]],h=n*.075;for(const[I,E]of[[t,d],[v,f]])u.push([l,I-h,E],[i,I,E-h],[i,I+h,E],[i,I,E+h],[z.CLOSE]);const M=(I,E)=>I.id(c+E).name("Régua · Almas Impuras").layer("TEXT").locked(!0).disableHit(!0).disableAutoZIndex(!0),y=(I,E,R,V)=>M(Y(),I).commands(u).strokeWidth(E*n).strokeColor(R).fillColor(R).zIndex(V).build(),k=n*.26,b=k*(r.length*.6+1),g=k*1.55,T=(t+v)/2,q=(d+f)/2-n*.38,j=M(Y(),"/placa").position({x:T,y:q}).commands([[l,-b/2,0],[i,-b/2+h,-g/2],[i,b/2-h,-g/2],[i,b/2,0],[i,b/2-h,g/2],[i,-b/2+h,g/2],[z.CLOSE]]).fillColor("#300c17").strokeColor("#e6bf72").strokeWidth(.018*n).zIndex(102).build(),W=M(xo(),"/valor").position({x:T-b/2,y:q-g/2}).plainText(r).textType("PLAIN").fontWeight(700).fontSize(k).textAlign("CENTER").textAlignVertical("MIDDLE").padding(0).width(b).height(g).fillColor("#fff2c4").zIndex(103).build();return[y("/borda",.085,"#300c17",100),y("/fio",.038,"#ffd883",101),j,W]}const $=o=>JSON.stringify([o.position,o.commands||o.text?.plainText,o.text?.width]);function eo(){let o,a=!1,n=[],t=new Map;return async function(v){if(o=v,!a){a=!0;try{for(;o!==void 0;){const f=o;if(o=void 0,!f)n.length&&await A.scene.local.deleteItems(n),n=[],t.clear();else if(!n.length)await A.scene.local.addItems(f),n=f.map(c=>c.id),t=new Map(f.map(c=>[c.id,$(c)]));else{const c=f.filter(l=>t.get(l.id)!==$(l));if(!c.length)continue;const r=new Map(c.map(l=>[l.id,l]));c.forEach(l=>t.set(l.id,$(l))),await A.scene.local.updateItems([...r.keys()],l=>l.forEach(i=>{const u=r.get(i.id);i.position=u.position,u.commands?i.commands=u.commands:i.text=u.text}),!0)}}}catch{n=[],t.clear()}finally{a=!1}}}}async function Ho(o){let a,n,t,d;const v=eo(),f=P+"/linha",c=P+"/olho",r=new Map,l="ai-obr:regua-publica";let i=(()=>{try{return localStorage.getItem(l)!=="0"}catch{return!0}})(),u=!1,h=()=>{},M=0,y=Date.now()*1e3;const k=50;function b(s){h(),u=!!s,M=performance.now(),A.broadcast.sendMessage(f,{linha:s,seq:++y},{destination:"REMOTE"}).catch(()=>{}),s&&(h=C(1200,()=>b(d)))}function g(){if(!i||!d){u&&b(null);return}h();const s=k-(performance.now()-M);!u||s<=0?b(d):h=C(s,()=>b(d))}function T(s,e){return d={x:n.x,y:n.y,u:t.x,v:t.y,distancia:s.distancia,custo:s.custo},g(),v(to(s,e,n,t))}function q(s,e){e.prazo?.(),e.anim?.(),e.anim=null,e.atual=e.alvo=null,e.mostra(null),e.prazo=C(5e3,()=>r.delete(s))}function j(s,e){const m=e.atual;e.mostra(to(m,o.dpi(),m,{x:m.u,y:m.v},f+"/"+s))}function W(s,e){if(e.anim)return;const m=()=>{e.anim=null;const p=e.atual,x=e.alvo;if(!p||!x)return;let D=!0;for(const S of["x","y","u","v"]){const w=x[S]-p[S];Math.abs(w)>.5?(p[S]+=w*.55,D=!1):p[S]=x[S]}p.distancia=x.distancia,p.custo=x.custo,j(s,e),D||(e.anim=C(22,m))};e.anim=C(0,m)}A.broadcast.onMessage(f,({connectionId:s,data:e})=>{if(!s||!Number.isSafeInteger(e?.seq))return;const m=e.linha;if(m&&(![m.x,m.y,m.u,m.v,m.distancia,m.custo].every(x=>Number.isFinite(x)&&Math.abs(x)<1e8)||m.distancia<0||m.custo<m.distancia))return;const p=r.get(s)||{mostra:eo(),seq:0};if(!(e.seq<=p.seq)){if(r.set(s,p),p.seq=e.seq,!m)return q(s,p);p.prazo?.(),p.alvo={...m},!p.atual||p.atual.x!==m.x||p.atual.y!==m.y?(p.atual={...m},j(s,p)):W(s,p),p.prazo=C(3600,()=>q(s,p))}});function I(){const s=i?"olho":"olho-fechado",e=i?"Régua visível para todos · Ocultar":"Régua privada · Mostrar para todos";return A.tool.createAction({id:c,icons:[{icon:new URL("acao/"+s+".svg",location.href).href,label:e,filter:{activeTools:[P]}}],onClick(){i=!i;try{localStorage.setItem(l,i?"1":"0")}catch{}return g(),I()}})}function E(s){const e=o.dpi(),m=Math.floor(s.pointerPosition.x/e),p=Math.floor(s.pointerPosition.y/e),x=o.blocos(),D=w=>m>=w.x&&m<w.x+w.n&&p>=w.y&&p<w.y+w.n;return x.find(w=>w.id===s.target?.id&&(!a||D(w)))||x.find(D)||{x:m,y:p,n:1,z:0}}let R;const V=s=>s&&!s.locked&&!s.attachedTo&&s.visible&&o.podeMover(s);function H(s,e){if(a||!e?.pointerPosition)return;const m=E(e),p=m.token;if(!V(p)||e.target&&(e.target.id!==p.id||e.target.locked))return;n={...e.pointerPosition},a={...m,n:1};const x=R={token:p,tamanho:m.n,dx:0,dy:0};x.pronta=A.interaction.startItemInteraction([p]).then(([D,S])=>(x.para=S,x.previa=()=>D(([w])=>{w.position={x:p.position.x+x.dx,y:p.position.y+x.dy}}),R===x&&x.previa(),!0)).catch(()=>(R===x&&O(),!1)),N(s,e)}async function J(s){const e=R;R=null,a=n=t=null,d=null,g();const m=v(null);if(!e||!await e.pronta)return m;try{if(s&&(e.x||e.y)){const p=e.token.position;await A.scene.items.updateItems([e.token.id],([x])=>{V(x)&&x.position.x===p.x&&x.position.y===p.y&&(x.position={x:p.x+e.x*e.dpi,y:p.y+e.y*e.dpi})})}}catch{A.notification.show("Não foi possível mover a criatura.","WARNING")}finally{e.para?.()}return m}function Q(s,e){return R&&e?.pointerPosition&&N(s,e),J(!0)}function O(){return J(!1)}function N(s,e){if(!a||!e?.pointerPosition)return;const{x:m,y:p}=e.pointerPosition;if(!(t?.x===m&&t.y===p)){if(t={x:m,y:p},R){const x=R,D=x.dpi=o.dpi();x.dx=m-n.x,x.dy=p-n.y;const S=w=>Math.sign(w)*Math.round(Math.abs(w)/D);return x.x=S(x.dx),x.y=S(x.dy),x.previa?.(),T(ao(a,{x:a.x+x.x,y:a.y+x.y,n:1,z:a.z},o.terreno(),x.tamanho),D)}T(ao(a,E(e),o.terreno()),o.dpi())}}function Z(s,e){a||!e?.pointerPosition||(n={...e.pointerPosition},a=E(e),N(s,e))}const X=new URL("acao/regua.svg",location.href).href;await A.tool.create({id:P,icons:[{icon:X,label:"Régua em metros (Almas Impuras)"}],defaultMode:K}),await A.tool.createMode({id:K,icons:[{icon:X,label:"Arraste para medir · diagonais alternadas",filter:{activeTools:[P]}}],cursors:[{cursor:"crosshair"}],onToolDown:Z,onToolDragStart:Z,onToolMove:N,onToolDragMove:N,onToolDragEnd:O,onToolUp:O,onToolDragCancel:O,onDeactivate:O,onKeyDown(s,e){e.key==="Escape"&&O()}}),await A.tool.createMode({id:P+"/mover",icons:[{icon:new URL("acao/caminhar.svg",location.href).href,label:"Mover e medir",filter:{activeTools:[P]}}],cursors:[{cursor:"grab"}],onToolDown:H,onToolDragStart:H,onToolMove:N,onToolDragMove:N,onToolDragEnd:Q,onToolUp:Q,onToolDragCancel:O,onDeactivate:O,onKeyDown(s,e){e.key==="Escape"&&O()}}),await I(),A.scene.onReadyChange(()=>{O();for(const[s,e]of r)q(s,e)})}const Lo=["Asas negras","Asas de luz",...Object.keys(vo),"Só altitude"],Po=o=>o.asasR>0?"Asas negras":Lo.includes(o.vooEstilo)?o.vooEstilo:"Ar",Jo=`
uniform vec2 size;
uniform float time;
uniform float luz;
half4 main(float2 coord){
  vec2 p=coord/size*2.0-1.0;
  p.x=abs(p.x);
  if(p.x<0.29 || p.y>0.38 || p.y< -0.94 || length(p)<0.44) return half4(0);
  float batida=sin(time*3.6-p.x*1.5);
  p.y-=batida*(p.x-0.30)*0.35;
  vec3 base=mix(vec3(0.034,0.017,0.072),vec3(0.91,0.57,0.12),luz);
  vec3 brilho=mix(vec3(0.56,0.42,0.86),vec3(1.0,1.0,0.94),luz);
  vec3 cor=vec3(0.0);
  float alfa=0.0;
  for(int j=0;j<14;j++){
    float curta=step(7.0,float(j));
    float k=mod(float(j),7.0)/6.0;
    vec2 raiz=vec2(0.30+0.23*k,-0.075-0.30*k);
    vec2 ponta=vec2(0.53+0.43*k,0.16-0.83*k+0.07*sin(3.14*k));
    ponta=mix(ponta,raiz+vec2(0.21,0.06-0.20*k),curta);
    vec2 d=ponta-raiz;
    float u=dot(p-raiz,d)/dot(d,d);
    if(u<0.0 || u>1.0)continue;
    float v=dot(p-raiz,vec2(-d.y,d.x))/length(d)+0.043*sin(u*3.14159);
    float w=(0.098-0.025*curta)*(1.0-u*u)*(0.55+0.60*sin(u*2.80));
    float borda=abs(v)-w;
    float a=1.0-smoothstep(-0.005,0.005,borda);
    float fio=1.0-smoothstep(0.0,0.006,abs(v));
    float reflexo=0.10+0.12*k+0.09*curta+0.45*fio+0.43*smoothstep(-0.022,0.0,borda);
    reflexo+=luz*(0.45+0.14*sin(time*3.6+u*4.0));
    cor=mix(cor,mix(base,brilho,min(1.0,reflexo)),a);
    alfa=max(alfa,a);
  }
  return half4(cor*alfa,alfa);
}`;function Qo(o,a,n,t,d,v){const f=Do(n);if(!f&&!n.vooAtivo&&!(n.asasR>0))return;const c=Po(n),r=t.r,l=G(f),i={tok:a.id,x:t.cx,y:t.cy},u=-.6*r,h=.235*r,M=h*(.57*l.length+.7),y=.16*r,k=M/2,b=[[-k,u],[-k+y*.6,u-y],[k-y*.6,u-y],[k,u],[k-y*.6,u+y],[-k+y*.6,u+y]].map(([g,T],q)=>[q?z.LINE:z.MOVE,g,T]).concat([[z.CLOSE]]);if(f&&o.push({...i,id:a.id+":voo:placa",tipo:"forma",cmd:b,cor:"#180d23",borda:"#ffe3a1",bw:r*.017,opac:.93,z:8},{...i,id:a.id+":voo:altura",tipo:"texto",txt:l,fs:h,w:M,lado:"c",px:0,py:u,cor:"#fff3c7",z:9}),!(d.qual==="desempenho"||n.ocultarAsas||c==="Só altitude"))if(c.startsWith("Asas")){const g=2.18*r;o.push({tok:a.id,id:a.id+":voo:asas",tipo:"aura",sksl:"asas",w:g*2,x:t.cx-g,y:t.cy-g,z:0,uni:[{name:"luz",value:c==="Asas de luz"?1:0}]})}else{const g=[];yo(g,a,{surto:{el:[c]}},t,{...d,aura:{on:!0,alc:.74,opac:.82,vel:1.2}},v);for(const T of g)o.push({...T,id:a.id+":voo:mana"})}}const no=[{id:"agarrao",n:"Agarrão",cor:"#c9c1b2",continuo:!0,d:"Correntes ligando os dois enquanto durar."},{id:"concentracao",n:"Concentração",cor:"#6fe0ff",continuo:!0,d:"Vínculo mágico enquanto durar."}],Zo=o=>no.find(a=>a.id===o)||no[0],Xo=`
uniform float time;
uniform vec2 size;
uniform float rin;     // raio do token / meia largura do efeito
uniform float opac;
uniform float qual;    // 1 = alta (com detalhes)
uniform vec3 cor;      // vermelho do sangue

float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * ruido(p); p = p * 2.1 + 5.3; a *= 0.5; } return v; }
/* corte (arranhão): segmento curvo afinando nas pontas */
float corte(vec2 q, vec2 a, vec2 b, float w) {
  vec2 pa = q - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  float lw = w * sin(h * 3.14159) + 0.0005;
  return smoothstep(lw, lw * 0.3, length(pa - ba * h));
}
/* mancha de sangue com respingos em volta */
float mancha(vec2 q, vec2 c, float r, float sd) {
  float e = length(q - c) / r + (fbm((q - c) * 7.0 + sd) - 0.5) * 0.9;
  float m = smoothstep(1.0, 0.85, e);
  for (int k = 0; k < 4; k++) {
    float fk = float(k), an = h1(sd + fk) * 6.2832, dd = r * (1.3 + h1(sd + fk + 9.0) * 0.9);
    m = max(m, smoothstep(r * 0.22, r * 0.12, length(q - c - vec2(cos(an), sin(an)) * dd)));
  }
  return m;
}

half4 main(float2 coord) {
  vec2 p = (coord / size) * 2.0 - 1.0;
  vec2 q = p / rin;                              // 1 = borda do token
  float d = length(q);
  vec2 dir = q / max(d, 0.001);
  float dentro = 1.0 - smoothstep(0.985, 1.0, d);
  float borda = fbm(dir * 2.4 + vec2(time * 0.15, 0.0)) * 0.22;
  float a = 0.0, esc = 0.0;
  vec3 c = cor;

    /* morrendo: token escurecido, batida do coração cada vez mais fraca, alma subindo e aro por fora */
    float per = 1.6, tt = fract(time / per);
    float b = exp(-pow((tt - 0.08) / 0.045, 2.0)) + 0.65 * exp(-pow((tt - 0.26) / 0.05, 2.0));
    esc = 0.5 + 0.12 * b;
    a = smoothstep(0.3 + borda, 1.02, d) * (0.45 + 0.4 * b);
    c = cor * 0.75;
    float alma = 0.0;
    if (qual > 0.5) {
      for (int k = 0; k < 5; k++) {
        float fk = float(k), vida = fract(time * 0.12 + h1(fk));
        float x = (h1(fk + 3.0) - 0.5) * 1.1 + sin(vida * 6.0 + fk) * 0.12;
        float y = 0.6 - vida * 1.9;
        vec2 e = (q - vec2(x, y)) * vec2(1.0, 0.45);
        float fio = smoothstep(0.03, 0.0, abs(q.x - x - sin(q.y * 8.0 + time) * 0.03)) * smoothstep(y - 0.02, y + 0.35, q.y) * smoothstep(y + 0.6, y + 0.3, q.y);
        alma += (smoothstep(0.11, 0.0, length(e)) + fio * 0.5) * sin(vida * 3.14159) * 0.45;
      }
      a = max(a, mancha(q, vec2(0.15, 0.55), 0.2, 11.0) * 0.65);
    }
    /* aro por fora do token */
    float aro = exp(-pow((d - 1.04 - 0.05 * b) / (0.035 + 0.04 * b), 2.0)) * (0.55 + 0.45 * b) * 1.4;
    float fora = exp(-pow(max(0.0, d - 1.0) / (0.08 + 0.14 * b), 2.0)) * step(1.0, d) * 0.45 * b;
    float o = min(1.0, max(aro, fora)) * opac;
    vec3 ca = mix(cor, vec3(1.0, 0.45, 0.45), aro * 0.5);
    if (d >= 1.0) return half4(half3(ca * o), half(o));
    /* a alma: branca azulada, por cima de tudo */
    float al = alma * dentro * opac;
    a *= dentro * opac; esc *= dentro * opac;
    float A = a + esc * (1.0 - a);
    vec3 col = c * a;
    col = col * (1.0 - al) + vec3(0.85, 0.9, 1.0) * al;
    A = A * (1.0 - al) + al;
    return half4(half3(col), half(A));
}
`,No=()=>({s:0,f:0});function Yo(o,a,n,t,d){if(!io(n))return;const v={...No(),...n.morte||{}},f=t.r,c=f*.085*(d.texto||1),r=c*2.5,l=f*.42,i={tok:a.id,x:t.cx,y:t.cy},u=(h,M,y)=>Array.from({length:20},(k,b)=>[b?z.LINE:z.MOVE,M+h*Math.cos(b*Math.PI/10),y+h*Math.sin(b*Math.PI/10)]).concat([[z.CLOSE]]);o.push({...i,id:`${a.id}:mt:f`,tipo:"forma",cmd:Co(-r*3.3,l-c*1.6,r*6.6,c*3.2),cor:"#0c0608",borda:"#d8b25a",bw:Math.max(1,f*.012),opac:.8,z:5});for(let h=0;h<3;h++){const M=-r*(2.9-h),y=r*(.9+h);o.push({...i,id:`${a.id}:mt:s${h}`,tipo:"forma",cmd:u(c,M,l),cor:h<v.s?"#3fcf6e":"#1a2a1e",borda:"#3fcf6e",bw:Math.max(1,f*.012),opac:.95,z:6}),o.push({...i,id:`${a.id}:mt:f${h}`,tipo:"forma",cmd:u(c,y,l),cor:h<v.f?"#e0303f":"#2a1216",borda:"#e0303f",bw:Math.max(1,f*.012),opac:.95,z:6})}(v.f>=3||v.s>=3)&&o.push({...i,id:`${a.id}:mt:n`,tipo:"texto",txt:v.f>=3?"MORTO":"ESTÁVEL",w:f*1.6*(d.texto||1),fs:f*.15*(d.texto||1),lado:"c",px:0,py:l-c*3.4,cor:v.f>=3?"#ff6a76":"#7af0a0",z:6})}const Co=(o,a,n,t)=>[[z.MOVE,o,a],[z.LINE,o+n,a],[z.LINE,o+n,a+t],[z.LINE,o,a+t],[z.CLOSE]];function oa(o,a,n,t,d,v){if(d.ferida===!1||!io(n))return;if(d.qual==="desempenho"){const i=v(t.r*.92,t.r*1.06,0,360,72).map(u=>u.length>1?[u[0],u[1]+t.cx,u[2]+t.cy]:u);o.push({tok:a.id,x:0,y:0,id:`${a.id}:ferp`,tipo:"forma",cmd:i,cor:"#a3121f",borda:"#a3121f",bw:0,opac:.6,z:0});return}const f=t.r*1.3,[c,r,l]=bo("#b0101e");o.push({tok:a.id,x:t.cx-f,y:t.cy-f,id:`${a.id}:ferida`,tipo:"aura",sksl:"ferida",w:2*f,z:0,uni:[["rin",t.r/f],["opac",1],["qual",d.qual==="alta"?1:0],["cor",{x:c,y:r,z:l}]].map(([i,u])=>({name:i,value:u}))})}export{Jo as A,Xo as F,zo as M,So as a,Zo as b,Do as c,C as d,Yo as e,Qo as f,Go as g,Lo as h,To as i,Po as j,qo as k,_o as l,G as m,Ko as n,Eo as o,oa as p,No as q,Ho as r,Bo as t};
