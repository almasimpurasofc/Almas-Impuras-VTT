import{b as x}from"./vfx-bordas-CDVRz8dx.js";const p={Fogo:[0,"#d8301a","#ffd25a"],Água:[1,"#2f9bff","#bff0ff"],Terra:[2,"#b07a3c","#e8c890"],Ar:[3,"#9fe8e0","#ffffff"],Eletricidade:[4,"#8f7bff","#e6e0ff"],Luz:[5,"#ffd76a","#fffbe6"],Trevas:[6,"#6a2bb0","#1a0630"],Criação:[7,"#ff8ad8","#e8fff8"]},g=o=>{const a=parseInt(String(o).replace("#",""),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]},z=`
uniform float time;
uniform vec2 size;
uniform float el1;      // elemento principal (0..7)
uniform float el2;      // segundo elemento (-1 = nenhum)
uniform vec3 a1;        // cor principal do 1º
uniform vec3 b1;        // brilho do 1º
uniform vec3 a2;
uniform vec3 b2;
uniform float rin;      // raio do token / meia largura do efeito (0..1)
uniform float inten;    // intensidade (0..2)
uniform float vel;      // velocidade (0..3)
uniform float opac;     // opacidade (0..1)
uniform float qual;     // 1 = alta, 0 = equilibrado
uniform float ativ;     // ativação: 0 → 1 ao ligar, 1 → 0 ao encerrar

${x}
// Os índices de Luz, Trevas e Criação são específicos do Surto.
vec2 padrao(float el,float a,float u,float t){
  float id=el>6.5?13.:el>5.5?5.:el>4.5?6.:el;
  vec2 desenho=desenhoBorda(id,a/6.2831853+.5,u*.83,qual>.5?13.:9.,t);
  float filamento=faixa(u-.18-.052*sin(5.*a-2.*t),.051);
  return vec2(desenho.x*.84+desenho.y*.86+.34*filamento,desenho.y+.29*filamento);
}
half4 main(float2 coord) {
  vec2 p = coord / size * 2.0 - 1.0;          // -1..1, centro do token
  float r = length(p);
  if (r > 1.0 || r < rin * 0.9) return half4(0);
  float t = time * vel, a = atan(p.y, p.x);
  float u = clamp((r - rin) / max(0.001, 1.0 - rin), 0.0, 1.0);
  /* ativação: a aura nasce da borda e se espalha; ao encerrar, recolhe */
  float lim = mix(0.0, 1.0, ativ);
  float corte = 1.-smoothstep(lim-.12,lim,u);
  vec2 v1 = padrao(el1, a, u, t);
  vec3 c = mix(a1, b1, clamp(v1.y, 0.0, 1.0));
  float al = clamp(v1.x, 0.0, 1.2);
  if (el2 > -0.5) {                            // dois elementos: se alternam ao redor do token
    vec2 v2 = padrao(el2, a, u, t + 11.0);
    float m = smoothstep(-0.35, 0.35, sin(a * 2.0 + t * 0.6));
    c = mix(c, mix(a2, b2, clamp(v2.y, 0.0, 1.0)), m);
    al = mix(al, clamp(v2.x, 0.0, 1.2), m);
  }
  /* anel de runas na borda do token */
  float rr = abs(u - 0.08);
  float runa = faixa(rr,.02) * step(0.55, fract((a / 6.2831853 + t * 0.05) * 24.0)) * 0.35;
  float brilho = faixa(u,.2) * 0.25;   // luz junto da moldura
  float fora = (1.-smoothstep(.75,1.,r));            // some antes da borda do efeito
  float A = clamp((al * inten + runa + brilho) * fora * corte * opac, 0.0, 1.0);
  if (ativ < 0.999) A += faixa(u-lim,.06) * (1.0 - ativ) * opac * 0.8 * step(0.001, ativ);
  vec3 col = mix(c, b1, runa * 0.7);
  return half4(col * A, A);
}
`;function y(o,a,r,e,i,v){const d={...A(),...i.aura||{}};if(!d.on||!r.surto)return;const m=(r.surto.el&&r.surto.el.length?r.surto.el:r.mana||[]).filter(t=>p[t]).slice(0,2);if(!m.length)return;const[s,l]=m.map(t=>p[t]),u=e.r*(1+d.alc);if(i.qual==="desempenho"){const t=v(e.r*1.01,e.r*(1+d.alc*.35),0,360,72).map(n=>n.length>1?[n[0],n[1]+e.cx,n[2]+e.cy]:n);o.push({tok:a.id,x:0,y:0,id:`${a.id}:aurap`,tipo:"forma",cmd:t,cor:s[1],borda:(l||s)[2],bw:Math.max(1,e.r*.02),opac:.35*d.opac,z:0});return}const f=t=>{const[n,b,h]=g(t);return{x:n,y:b,z:h}};o.push({tok:a.id,x:e.cx-u,y:e.cy-u,id:`${a.id}:aura`,tipo:"aura",w:2*u,z:0,uni:[["el1",s[0]],["el2",l?l[0]:-1],["a1",f(s[1])],["b1",f(s[2])],["a2",f((l||s)[1])],["b2",f((l||s)[2])],["rin",e.r/u],["inten",d.inten],["vel",d.vel],["opac",d.opac],["qual",i.qual==="alta"?1:0],["ativ",1]].map(([t,n])=>({name:t,value:n}))})}const A=()=>({on:!0,inten:1,vel:1,alc:.6,opac:.9}),R=(o,a,r)=>({surto:{el:(a&&a.length?a:o.mana||[]).slice(0,2),r:r||0,t0:Date.now()}}),j=()=>({surto:null});function E(o){if(!o.surto||!(o.surto.r>0))return{surto:o.surto,fim:!1};const a=o.surto.r-1;return a<=0?{surto:null,fim:!0}:{surto:{...o.surto,r:a},fim:!1}}const c="Citada no livro sem regra própria: siga o que diz o efeito que a causou.",q=[{id:"agarrado",n:"Agarrado",cor:"#9a6b32",d:"Deslocamento reduzido a 0 e sem bônus de deslocamento. −2 nas jogadas de ataque. Termina se o agarrador ficar Incapacitado ou se um efeito tirar a criatura do alcance dele."},{id:"caido",n:"Caído",cor:"#7a5a3a",d:"−2 nas jogadas de ataque. Criaturas a até 1,5 m recebem +2 para atacá-la; ataques à distância contra ela sofrem −2. Pode rastejar (cada quadrado custa 1,5 m a mais). Levantar-se gasta metade do deslocamento máximo."},{id:"cego",n:"Cego",cor:"#4a4f6a",d:"Não enxerga: falha automaticamente em testes de Sabedoria (Percepção) ligados à visão. −2 nas jogadas de ataque; ataques contra ela recebem +2 (menos de quem também está cego)."},{id:"contido",n:"Contido",cor:"#3f6f86",d:"Preso, congelado ou impedido de se mover: deslocamento 0, −2 nas jogadas de ataque e criaturas recebem +2 para atacá-la."},{id:"amedrontado",n:"Amedrontado",cor:"#6a3fa0",d:c},{id:"confuso",n:"Confuso",cor:"#a0508a",d:c},{id:"envenenado",n:"Envenenado",cor:"#3f8a3a",d:c},{id:"exaustao",n:"Exaustão",v:!0,cor:"#8a7a3a",d:c},{id:"incapacitado",n:"Incapacitado",cor:"#6a6a6a",d:c+" Um agarrador Incapacitado solta quem estava agarrado."},{id:"inconsciente",n:"Inconsciente",cor:"#3a4f8a",d:c},{id:"morrendo",n:"Morrendo",cor:"#a3182b",d:"Recebida quando os Pontos de Vida chegam a 0."},{id:"surdo",n:"Surdo",cor:"#5a6a7a",d:c},{id:"sangramento",n:"Sangramento",cor:"#8a1020",v:!0,d:"Ataque Furtivo (talento): perde, no início de cada turno, Pontos de Vida iguais ao valor (d6 sacrificados), por metade do nível + 1 rodadas, a menos que recupere todos os PV."}],P="Uma criatura não pode ser afetada pela mesma condição mais de uma vez ao mesmo tempo.",C=o=>q.find(a=>a.id===o)||{id:o,n:o,cor:"#666",d:""};function U(o,a,r={}){return{cond:[...(o.cond||[]).filter(i=>i.id!==a),{id:a,r:0,v:C(a).v?1:0,o:"",s:!1,...(o.cond||[]).find(i=>i.id===a),...r}]}}const k=(o,a)=>({cond:(o.cond||[]).filter(r=>r.id!==a)});function I(o){const a=[],r=[];for(const e of o.cond||[])if(e.r>0){if(e.r-1<=0){a.push(e);continue}r.push({...e,r:e.r-1})}else r.push(e);return{cond:r,fim:a}}export{p as A,q as C,P as N,z as a,A as b,C as c,U as d,j as e,I as f,g as h,R as l,y as p,E as r,k as t};
