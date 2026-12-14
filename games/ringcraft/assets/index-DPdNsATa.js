(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const $ of c.addedNodes)$.tagName==="LINK"&&$.rel==="modulepreload"&&a($)}).observe(document,{childList:!0,subtree:!0});function s(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=s(o);fetch(o.href,c)}})();const r=(e,t)=>({a:e,b:t}),y=({a:e,b:t})=>e*e+t*t,u=({a:e,b:t})=>`${e},${t}`,U=(e,t)=>r(e.a+t.a,e.b+t.b),K=(e,t)=>r(e.a*t.a-e.b*t.b,e.a*t.b+e.b*t.a),F=[r(1,1),r(2,1),r(2,-1)],E={a:6,b:4},z=F[0],L={p:z,from:K(z,r(1,0)),to:K(z,r(2,0))};function C(e){if(u(e)===u(L.from))return L.to;if(u(e)===u(L.to))return L.from}const I=e=>String(e).replace("-","−");function p({a:e,b:t}){if(t===0)return I(e);const s=Math.abs(t)===1?"i":`${Math.abs(t)}i`;return e===0?`${t<0?"−":""}${s}`:`${I(e)}${t<0?"−":"+"}${s}`}function Q(e,t){const s=y(t);if(s===0)return;const{a,b:o}=K(e,r(t.a,-t.b));return a%s===0&&o%s===0?r(a/s||0,o/s||0):void 0}function V(e){const t=[];let s=e;for(const a of F)for(;y(s)>1;){const o=Q(s,a);if(!o)break;t.push(a),s=o}if(y(s)!==1||t.length<2)throw new Error("The encounter is not a solvable composite");return t}const O=[r(3,1),r(5,0),r(-2,4)].map(e=>{const t=V(e),s=t.length>=3?"tower":e.b===0?"sieve":"rift";return{at:e,kind:s,name:{tower:"塔卫",sieve:"双面筛灵",rift:"裂隙兽"}[s],depth:t.length}}),G=()=>({position:r(1,0),cleared:new Set,trail:[],hp:3,phase:"field",moves:0,message:"沿实轴向东，靠近 3+i 的裂隙。"});function X(e,t){if(t.type==="reset")return G();if(e.phase==="victory"||e.phase==="defeat")return e;if(t.type==="heal")return!e.soul||e.hp===3?e:{...e,hp:e.hp+1,soul:void 0,message:"燃魂，恢复一点心火。"};if(t.type==="move"||t.type==="shortcut"){if(e.phase!=="field")return e;const i=t.type==="shortcut"?C(e.position):y(t.delta)===1?U(e.position,t.delta):void 0;if(!i||Math.abs(i.a)>E.a||Math.abs(i.b)>E.b)return e;const v=O.find(k=>u(k.at)===u(i)&&!e.cleared.has(u(i)));return v?{...e,phase:"battle",battle:{foe:v,armor:i,steps:[]},message:"试用一枚素符：整除才能削去一层。"}:{...e,position:i,trail:[...e.trail.slice(-7),e.position],moves:e.moves+1,message:t.type==="shortcut"?`${p(e.position)} → ${p(i)}，沿素径 ${p(L.p)}。`:e.message}}if(!e.battle)return e;const s=F[t.rune];if(!s)return e;const a=e.battle.armor,o=Q(a,s);if(!o){const i=e.hp-1;return{...e,hp:i,phase:i?"battle":"defeat",message:i?`${p(s)} ∤ ${p(a)}。反噬失去一点心火。`:"心火已熄。回到起点，试另一枚素符。"}}const c=[...e.battle.steps,s];if(y(o)!==1)return{...e,battle:{...e.battle,armor:o,steps:c},message:`${p(a)} ÷ (${p(s)}) = ${p(o)}`};const $=new Set(e.cleared).add(u(e.battle.foe.at)),m=[...c,...!o.b&&o.a===1?[]:[o]].map(i=>`(${p(i)})`).join(" · ");return{...e,cleared:$,trail:[...e.trail.slice(-7),e.position],position:e.battle.foe.at,battle:void 0,soul:e.soul??e.battle.foe.at,phase:$.size===O.length?"victory":"field",moves:e.moves+1,message:`${p(e.battle.foe.at)} = ${m}  ·  ${e.soul?"魂匣已满":"拾得一魂"}`}}const d={ink:"#ece8dc",soft:"#7f879c",blue:"#74c0fc",pink:"#f783ac",red:"#ff6b6b"};class Y{constructor(t){this.seed=t}seed;wobble(t){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,t*(this.seed/4294967296*2-1)}line(t,s,a,o,c,$=1){const m=i=>i.toFixed(2);return[-1,1].map(i=>{const v=Math.min(4,Math.hypot(t-a,s-o)*.055),k=t+this.wobble(.7),f=s+this.wobble(.7)+.55*i,x=a+this.wobble(.7),w=o+this.wobble(.7)+.55*i;return`<path d="M${m(k)} ${m(f)} Q${m((k+x)/2+this.wobble(v))} ${m((f+w)/2+this.wobble(v))} ${m(x)} ${m(w)}" fill="none" stroke="${c}" stroke-width="${$}" stroke-opacity="${i<0?.66:.43}" stroke-linecap="round"/>`}).join("")}round(t,s,a,o,c=1){return[-1,1].map($=>{const m=this.wobble(.9),i=this.wobble(.9),v=a+this.wobble(.9),k=a+this.wobble(.9),f=(x,w)=>`${(t+m+x*v).toFixed(2)} ${(s+i+w*k).toFixed(2)}`;return`<path d="M${f(.01,-1)} C ${f(.65,-1.03)} ${f(1.03,-.55)} ${f(1,.02)} S ${f(.54,1.04)} ${f(-.02,1)} ${f(-1.03,.48)} ${f(-1,-.04)} ${f(-.58,-1.08)} ${f(.1,-.98)}" fill="none" stroke="${o}" stroke-width="${c}" stroke-opacity="${$<0?.67:.38}" stroke-linecap="round"/>`}).join("")}}const D=document.querySelector("#game"),T=850,W=516,R=51,q=425,A=261,Z=Array.from({length:9},(e,t)=>Array.from({length:13},(s,a)=>r(a-E.a,E.b-t))).flat(),B={arrowleft:r(-1,0),a:r(-1,0),arrowright:r(1,0),d:r(1,0),arrowup:r(0,1),w:r(0,1),arrowdown:r(0,-1),s:r(0,-1)};let n=G();const S=e=>[q+R*e.a,A-R*e.b];function ee(){const e=new Y(42),t=n.phase==="field"?C(n.position):void 0,s=Z.map(l=>{const[b,h]=S(l),N=y(l),j=n.phase==="field"&&y(r(l.a-n.position.a,l.b-n.position.b))===1,M=t&&u(t)===u(l),P=N<=1,_=P?d.ink:d.soft;return`<g transform="translate(${b} ${h})" data-cell="${u(l)}" class="tile ${j||M?"adjacent":""}">
      <circle r="23" fill="transparent" pointer-events="all"/>
      <g pointer-events="none" opacity="${P?.8:.56}">${e.line(-4,0,4,0,_,.8)+e.line(0,-4,0,4,_,.8)}</g>
      ${P?`<text class="axis-number" y="20">${p(l)}</text>`:""}
      ${j||M?`<g class="move-ring">${e.round(0,0,M?16:10,d.blue,M?1.35:.8)}</g>`:""}
    </g>`}).join(""),a=[1,2,3,4,5,6,7].map(l=>e.round(q,A,l*R,d.soft,.8)).join(""),o=(l,b,h)=>e.line(l-h,b,l+h,b,d.ink,.7)+e.line(l,b-h,l,b+h,d.ink,.7),c=Array.from({length:46},(l,b)=>{const h=20+(b*181+79)%(T-40),N=12+(b*131+b*b*3)%(W-24);return b%6===0?o(h,N,2):`<circle cx="${h}" cy="${N}" r=".65" fill="${d.ink}"/>`}).join(""),$=n.trail.map(l=>{const[b,h]=S(l);return e.round(b,h,3,d.blue,.7)}).join(""),m=O.map(l=>{const[b,h]=S(l.at),N=n.cleared.has(u(l.at)),j=n.battle?.foe===l,M=N?d.blue:j?d.red:d.pink;return`<g class="foe ${j?"active":""} ${N?"cleared":""}" transform="translate(${b} ${h})">
      ${e.round(0,0,j?24:20,M,j?1.6:1.15)}
      <text y="4" fill="${M}">${p(l.at)}</text>
      ${j?e.line(-17,28,17,28,M,1.2):""}</g>`}).join(""),[i,v]=S(n.position),[k,f]=S(L.from),[x,w]=S(L.to),H=O.some(l=>u(l.at)===u(n.position));return`<svg class="field" viewBox="0 0 ${T} ${W}" aria-label="高斯整数浅滩" role="img">
    <g pointer-events="none">
      <g opacity=".35">${c}</g>
      <g opacity=".23">${a}</g>
      <g opacity=".43">${e.line(51,A,799,A,d.soft,1)+e.line(q,22,q,498,d.soft,1)}</g>
      <text x="792" y="${A-10}" class="axis-number">Re</text><text x="${q+19}" y="26" class="axis-number">Im</text>
      <text x="111" y="44" class="map-note">a + bi</text><text x="112" y="478" class="map-note less">N = a² + b²</text>
    </g>
    <g>${s}</g>
    <g pointer-events="none" data-prime-lane="${t?"ready":"idle"}" class="prime-lane ${t?"open-lane":""}">
      ${e.line(k,f,x,w,d.blue,t?2:1.2)+e.round(k,f,12,d.blue,1)+e.round(x,w,12,d.blue,1)}
      <text x="${x+21}" y="${w-10}" text-anchor="start">1+i 素径</text>
    </g>
    <g pointer-events="none" class="trail">${$}</g>
    <g pointer-events="none">${m}</g>
    <g transform="translate(${i} ${v})" data-player="${u(n.position)}" class="player" pointer-events="none">
      ${e.round(0,0,H?26:21,d.blue,1.5)}
      ${H?"":`<text y="4">${p(n.position)}</text>`}
    </g>
  </svg>`}function te(){if(n.phase==="defeat"||n.phase==="victory"){const a=n.phase==="victory";return`<aside class="field-note finish" aria-label="${a?"胜利":"战败"}">
      <h2>${a?"浅滩已清":"心火已熄"}</h2>
      <div class="note-equation">${a?"3 / 3":"0 / 3"}</div>
      <p>${a?"三处守卫已分解。":"再试一种分解顺序。"}</p>
      <button class="key-button restart" data-reset>重来 <kbd>R</kbd></button>
    </aside>`}if(!n.battle)return`<aside class="field-note survey" aria-label="浅滩记录">
    <h2>浅滩记录</h2><div class="note-equation">${n.cleared.size} / 3</div>
    <p>${n.cleared.size?"已清的格可以自由通过。":"粉色圆圈是尚未分解的守卫。"}</p>
  </aside>`;const{foe:e,armor:t,steps:s}=n.battle;return`<aside class="field-note encounter" aria-label="正在战斗">
    <h2>${e.name} <small>N = ${y(e.at)}</small></h2>
    <div class="note-equation armor">${p(t)}</div>
    <p>当前余式 <span class="mono">N = ${y(t)}</span></p>
    <p class="steps">已削去 <span class="mono">${s.length} / ${e.depth}</span> 层</p>
  </aside>`}function J(){const e=n.phase==="battle",t=n.soul&&n.hp<3&&!["victory","defeat"].includes(n.phase);D.innerHTML=`<section class="table" data-phase="${n.phase}">
    <header class="masthead">
      <h1>Ringcraft</h1><span class="location">高斯浅滩</span>
      <div class="header-meta"><span aria-label="心火 ${n.hp}/3">心火 <b>${n.hp}<span>/3</span></b></span>
      <button class="reset" data-reset aria-label="重置远征">重来 <kbd>R</kbd></button></div>
    </header>
    <div class="stage">
      <div class="stage-main">${ee()}</div>
      ${te()}
    </div>
    <div class="console">
      <div class="telemetry"><span>位置</span><strong data-position>${p(n.position)}</strong><span class="mono">N = ${y(n.position)}</span></div>
      <div class="armory"><span>${e?"击破":"素符"}</span><div class="runes">
        ${F.map((s,a)=>`<button class="rune" data-strike="${a}" aria-label="素符 ${p(s)}" ${e?"":"disabled"}><kbd>${a+1}</kbd><b>${p(s)}</b></button>`).join("")}
      </div></div>
      <button class="key-button soul ${n.soul?"loaded":""}" data-heal ${t?"":"disabled"} aria-label="${n.soul?"燃魂恢复心火":"尚未俘获魂"}">魂 <b class="mono">${n.soul?"1":"0"}</b> <kbd>F</kbd></button>
    </div>
    <footer><p class="dispatch" role="status">${n.message}</p><p class="controls"><kbd>方向键 / WASD</kbd> 移动 · <kbd>E</kbd> 素径，也可点格</p></footer>
  </section>`}function g(e,t){const s=X(n,e);s!==n&&(n=s,J(),t&&D.querySelector(t)?.focus({preventScroll:!0}))}window.addEventListener("keydown",e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.repeat)return;const t=e.key.toLowerCase();B[t]?(e.preventDefault(),g({type:"move",delta:B[t]})):t==="1"||t==="2"||t==="3"?(e.preventDefault(),g({type:"strike",rune:Number(t)-1})):t==="e"?g({type:"shortcut"}):t==="f"?g({type:"heal"}):t==="r"&&g({type:"reset"})});D.addEventListener("click",e=>{const t=e.target,s=t.closest("[data-strike]");if(s){g({type:"strike",rune:Number(s.dataset.strike)},`[data-strike="${s.dataset.strike}"]:enabled`);return}if(t.closest("[data-heal]")){g({type:"heal"});return}if(t.closest("[data-reset]")){g({type:"reset"});return}const a=t.closest("[data-cell]")?.getAttribute("data-cell");if(a){const[o,c]=a.split(",").map(Number),$=C(n.position);$&&u(r(o,c))===u($)?g({type:"shortcut"}):g({type:"move",delta:r(o-n.position.a,c-n.position.b)})}});J();
