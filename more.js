/* The chapters after the story: the piece on people, the film, and the print.
   main.js has already set up window.__site (HD = big sharp screen, calm = the visitor asked for less motion). */
{
const { THREE } = window.LIB, { HD, calm } = window.__site;
const $=s=>document.querySelector(s), el=(t,c,h)=>{ const e=document.createElement(t); if(c)e.className=c; if(h!=null)e.innerHTML=h; return e; };

/* ---------- on people ---------- */
// every choice: what the line says, then the clip and the photos. A photo is [file, what it shows, which part to keep in view]
const WEAR={
  pendant:{ her:['במידה האמיתית: תליון של 20 מ״מ על שרשרת של מילימטר אחד. הוא נעצר בדיוק מעל הלב.',['pendant-her-close','מקרוב, על החולצה','50% 50%'],['film-her','ליד החלון','34% 50%']],
            him:['אותו תליון ובאותה מידה, 20 מ״מ, על שרשרת ארוכה יותר.',['pendant-him-close','מקרוב, על הסריג','50% 50%'],['film-him','בסמטה, בין ערביים','70% 50%']] },
  bracelet:{ her:['אותו עיצוב ב־12 מ״מ, על שרשרת יד דקה.',['bracelet-her','הצמיד כולו','50% 50%'],['bracelet-her-close','מקרוב','50% 50%'],['film-book','מעל ספר פתוח','58% 50%']],
             him:['אותו עיצוב ב־12 מ״מ, על חוט עור קלוע של 3 מ״מ.',['bracelet-him','הצמיד כולו','50% 50%'],['bracelet-him-close','מקרוב','50% 50%'],['film-cuff','מתחת לשרוול לבן','46% 50%']] } };
const pick={what:'pendant',whom:'her',shot:0}, who=$('.who'), box=$('.wear'); let seen=false;
const radios=(id,opts)=>opts.forEach(([v,t])=>{ const b=el('button','',t); b.type='button'; b.setAttribute('role','radio'); b.dataset.v=v; b.onclick=()=>{ pick[id]=v; pick.shot=0; wear(); };
  b.onkeydown=e=>{ if(/^Arrow/.test(e.key)){ e.preventDefault(); const o=b.nextElementSibling||b.previousElementSibling; o.focus(); o.click(); } }; $('#'+id).append(b); });
radios('what',[['pendant','תליון'],['bracelet','צמיד']]); radios('whom',[['her','על אישה'],['him','על גבר']]);
function stage(){ const k=pick.what+'-'+pick.whom, s=WEAR[pick.what][pick.whom][pick.shot]; let n;
  if(!pick.shot){ n=el('video'); Object.assign(n,{muted:true,loop:true,playsInline:true,poster:`assets/w-${k}.webp`}); n.setAttribute('aria-label',(pick.what==='pendant'?'תליון ':'צמיד ')+(pick.whom==='her'?'על אישה':'על גבר'));
    if(seen){ n.src=`assets/w-${k}${HD?'-hd':''}.mp4`; if(!calm)n.play().catch(()=>{}); } const p=new Image(); p.onload=p.onerror=()=>show(n); p.src=n.poster; }
  else { n=el('img','zoom'); n.alt=s[1]; n.style.objectPosition=s[2]; n.onload=()=>show(n); n.onclick=()=>big(s); n.src=`assets/p-${s[0]}.webp`; }
  stage.now=n; who.append(n); }
const show=n=>{ if(stage.now!==n){ n.remove(); return; } requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add('in'))); setTimeout(()=>[...who.children].forEach(c=>{ if(c!==stage.now)c.remove(); }),650); };
function wear(){ const W=WEAR[pick.what][pick.whom], k=pick.what+'-'+pick.whom; box.dataset.p=pick.what;
  for(const id of ['what','whom'])for(const b of $('#'+id).children){ const on=pick[id]===b.dataset.v; b.setAttribute('aria-checked',on); b.tabIndex=on?0:-1; }
  $('.tells').textContent=W[0]; $('.shots').replaceChildren(...W.map((s,i)=>{ const b=el('button',i?'':'v'); b.type='button'; b.setAttribute('aria-pressed',i===pick.shot); b.setAttribute('aria-label',i?s[1]:'וידאו'); const m=new Image(); m.alt=''; m.loading='lazy'; m.src=i?`assets/p-${s[0]}.webp`:`assets/w-${k}.webp`; if(i)m.style.objectPosition=s[2]; b.append(m);
    b.onclick=()=>{ pick.shot=i; [...$('.shots').children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i)); stage(); }; return b; })); stage(); }
function big(s){ const d=el('dialog','big'), m=new Image(), x=el('button','','לסגור'); m.src=`assets/p-${s[0]}.webp`; m.alt=s[1]; x.type='button'; d.append(m,x); m.onclick=x.onclick=()=>d.close(); d.onclose=()=>d.remove(); document.body.append(d); d.showModal(); }
wear();
new IntersectionObserver(([e])=>{ const v=who.querySelector('video'); if(e.isIntersecting){ if(!seen){ seen=true; if(!pick.shot){ v.src=`assets/w-${pick.what}-${pick.whom}${HD?'-hd':''}.mp4`; } } if(v&&!calm)v.play().catch(()=>{}); } else v&&v.pause(); },{rootMargin:'50% 0px'}).observe(box);

/* ---------- the film ---------- */
{ const f=$('.film'), v=f.querySelector('video'); $('#play').onclick=()=>{ if(!v.src)v.src=HD?v.dataset.film.replace('.mp4','-hd.mp4'):v.dataset.film; f.classList.add('on'); v.controls=true; f.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'}); v.play().catch(()=>{}); v.focus(); };
  v.onended=()=>{ f.classList.remove('on'); v.controls=false; v.removeAttribute('src'); v.load(); }; new IntersectionObserver(([e])=>{ if(!e.isIntersecting&&!v.paused)v.pause(); }).observe(f); }

/* ---------- the print: the real parts, laid out as they lie on the plate ---------- */
const PIN='את שני החצאים מחברים עם חתיכות חוט הדפסה של 1.75 מ״מ שנכנסות לחורים, וטיפת דבק.';
const PLATE=[ {t:'לענידה, מוגדל',lh:.08,f:[['מה מקבלים','תליון 52 מ״מ ותליון לצמיד, 32 מ״מ'],['זמן','שעה ורבע'],['חומר','5 גרם זהב, 2 גרם לבן']],last:'משחילים שרשרת או חוט של עד 2 מ״מ בטבעת, ועונדים.'},
  {t:'לתצוגה, 12 ס״מ',lh:.12,f:[['מה מקבלים','תליון גדול משני הצדדים, בשני חצאים'],['זמן','שלוש שעות וחצי'],['חומר','24 גרם זהב, 4 גרם לבן']],last:PIN},
  {t:'ערכת 7 7 0',lh:.12,f:[['מה מקבלים','שתי ספרות 7 והמוח, כל חלק בשני חצאים'],['זמן','שעה ו־50 דקות'],['חומר','12 גרם זהב, 2 גרם לבן']],last:PIN} ];
const HOW=['פותחים את הקובץ ב־Bambu Studio ומתאימים צבעים לגלילים: 1 זהב, 2 לבן.','משטח Textured PEI, ודלת או מכסה פתוחים, כי זה PLA.','בלי תמיכות. כל חלק שוכב על הצד השטוח שלו.'];
const cv=$('#bed'); let gl=null, scene, cam, cur=-1, W=1, H=1, yaw=-.24, tilt=.98, hold=0, on=false, t0=0, size=[100,80]; const made={};
const solid=(base,lh,rough)=>new THREE.ShaderMaterial({uniforms:{base:{value:new THREE.Color(...base)},lh:{value:lh},rough:{value:rough}},
  vertexShader:`varying vec3 P,N; void main(){ P=position; N=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader:`varying vec3 P,N; uniform vec3 base; uniform float lh,rough;
  void main(){ vec3 n=normalize(N), v=normalize(cameraPosition-P);
    float L=P.z/lh, w=fwidth(L), vis=1.-smoothstep(.22,.55,w), side=1.-abs(n.z);              // the layers of the print, only where they are large enough to draw
    n=normalize(n+vec3(0.,0.,cos(6.2832*L)*.42*vis*smoothstep(.05,.5,side)));
    float T=(P.x+P.y)*.7071/.42, tv=1.-smoothstep(.22,.55,fwidth(T)); n=normalize(n+vec3(.7071,.7071,0.)*cos(6.2832*T)*.10*tv*smoothstep(.9,.99,n.z));
    vec3 r=reflect(-v,n), k=normalize(vec3(-.45,.55,.8)), k2=normalize(vec3(.8,-.2,.45));
    float env=.40+.62*smoothstep(-.2,.9,r.z)+.95*smoothstep(.80-.3*rough,.99,dot(r,k))+.45*smoothstep(.84-.3*rough,.99,dot(r,k2)), dif=.42+.60*max(dot(n,k),0.)+.18*max(dot(n,k2),0.);
    float fr=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(base*dif,mix(base,vec3(1.,.95,.85),.18)*env*1.12,mix(.62,.12,rough))+fr*.10; gl_FragColor=vec4(c,1.); }`});
function shadow(parts,w,h,cx,cy){ const K=1024/Math.max(w,h), c=el('canvas'); c.width=w*K; c.height=h*K; const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.shadowColor='rgba(0,0,0,.9)'; g.shadowOffsetX=5000;
  for(const [blur,a] of [[34,.5],[9,.75]]){ g.shadowBlur=blur; g.globalAlpha=a; for(const o of parts){ g.beginPath(); const p=o.P, i=o.I; for(let q=0;q<i.length;q+=3)for(let z=0;z<3;z++){ const v=i[q+z]*3, x=(p[v]+o.x-cx+w/2+.8)*K-5000, y=(h/2-(p[v+1]+o.y-cy)+.8)*K; z?g.lineTo(x,y):g.moveTo(x,y); } g.fill(); } }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.NoColorSpace; return t; }
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
async function plate(k){ if(made[k])return made[k]; return made[k]=(async()=>{ const D=await (await fetch(`assets/print-${k+1}.json`)).json(), G=new THREE.Group(), parts=[]; let b=[1e9,1e9,-1e9,-1e9];
  for(const o of D)for(const [n,m] of [['metal',solid([.96,.70,.24],PLATE[k].lh,0)],['stones',solid([.93,.94,.95],PLATE[k].lh,1)]]){ const q=new Int16Array(raw(o[n].p)), P=Float32Array.from(q,v=>v/250), I=new Uint16Array(raw(o[n].i)), g=new THREE.BufferGeometry();
    for(let i=0;i<P.length;i+=3){ b=[Math.min(b[0],P[i]+o.x),Math.min(b[1],P[i+1]+o.y),Math.max(b[2],P[i]+o.x),Math.max(b[3],P[i+1]+o.y)]; }
    if(n==='metal')parts.push({P,I,x:o.x,y:o.y}); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setIndex(new THREE.BufferAttribute(I,1)); g.computeVertexNormals(); const M=new THREE.Mesh(g,m); M.position.set(o.x,o.y,0); G.add(M); }
  const cx=(b[0]+b[2])/2, cy=(b[1]+b[3])/2, w=Math.ceil((b[2]-b[0]+14)/10)*10, h=Math.ceil((b[3]-b[1]+14)/10)*10; G.children.forEach(m=>{ m.position.x-=cx; m.position.y-=cy; m.material.vertexShader=m.material.vertexShader.replace('P=position','P=(modelMatrix*vec4(position,1.)).xyz'); });
  const slab=new THREE.Mesh(new THREE.PlaneGeometry(w+4,h+4),new THREE.ShaderMaterial({transparent:true,uniforms:{s:{value:shadow(parts,w,h,cx,cy)},z:{value:new THREE.Vector2(w,h)}},vertexShader:`varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec2 p; uniform sampler2D s; uniform vec2 z; float R(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec2 d=abs(p)-z*.5+5.; float e=length(max(d,0.))-5., a=1.-smoothstep(-fwidth(e),fwidth(e),e); vec2 g=abs(fract(p/10.+.5)-.5)*10., f=fwidth(p); float l=max(1.-smoothstep(0.,1.4*f.x,g.x),1.-smoothstep(0.,1.4*f.y,g.y));
      vec3 c=mix(vec3(.055,.085,.19),vec3(.10,.145,.30),.5+.5*p.y/z.y)+l*.055+(R(floor(p*5.))-.5)*.018; c*=mix(.32,1.,texture2D(s,p/z+.5).r); gl_FragColor=vec4(c,a); }`})); slab.position.z=-.03; G.add(slab); G.userData=[w,h]; return G; })(); }
function start(){ gl=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}); gl.outputColorSpace=THREE.LinearSRGBColorSpace; gl.setClearColor(0,0); scene=new THREE.Scene(); cam=new THREE.PerspectiveCamera(26,1,10,3000); fit(); new ResizeObserver(fit).observe(cv); }
function fit(){ const w=cv.clientWidth, h=cv.clientHeight; if(!w||!gl)return; W=w; H=h; gl.setPixelRatio(Math.min(devicePixelRatio,2)); gl.setSize(W,H,false); cam.aspect=W/H; cam.updateProjectionMatrix(); draw(); }
function draw(){ if(!gl||!scene.children.length)return; const [w,h]=size, s=Math.sin(tilt), c=Math.cos(tilt), across=Math.abs(w*Math.cos(yaw))+Math.abs(h*Math.sin(yaw)), up=(Math.abs(w*Math.sin(yaw))+Math.abs(h*Math.cos(yaw)))*s, T=Math.tan(cam.fov*Math.PI/360), d=Math.max(across/(2*T*cam.aspect*.93),up/(2*T*.80))+up*.18;
  cam.up.set(0,0,1); cam.position.set(Math.sin(yaw)*c*d,-Math.cos(yaw)*c*d,s*d); cam.lookAt(0,0,0); gl.render(scene,cam); }
async function choose(k){ cur=k; [...$('.plates').children].forEach((b,i)=>{ b.setAttribute('aria-selected',i===k); b.tabIndex=i===k?0:-1; }); $('.facts').innerHTML=PLATE[k].f.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); $('.how').innerHTML=[...HOW,PLATE[k].last].map(x=>`<li>${x}</li>`).join('');
  if(!on)return; if(!gl)start(); const G=await plate(k); if(cur!==k)return; scene.clear(); scene.add(G); size=G.userData; draw(); }
PLATE.forEach((p,i)=>{ const b=el('button','',p.t); b.type='button'; b.setAttribute('role','tab'); b.onclick=()=>choose(i); b.onkeydown=e=>{ const d={ArrowLeft:1,ArrowRight:-1}[e.key]; if(d){ e.preventDefault(); const n=(i+d+3)%3; $('.plates').children[n].focus(); choose(n); } }; $('.plates').append(b); }); choose(0);
new IntersectionObserver(([e])=>{ const was=on; on=e.isIntersecting; if(on&&!was){ if(cur>=0)choose(cur); if(!calm){ t0=performance.now()-(t0||0); requestAnimationFrame(loop); } } },{rootMargin:'30% 0px'}).observe($('.print'));
let near=0; function loop(n){ if(!on)return; requestAnimationFrame(loop); if(hold<n&&hold!==Infinity){ near+=.016; yaw+=Math.cos(near*.32)*.0016; draw(); } }
{ let px,py; cv.addEventListener('pointerdown',e=>{ px=e.clientX; py=e.clientY; hold=Infinity; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointermove',e=>{ if(hold!==Infinity)return; yaw-=(e.clientX-px)/W*3.6; if(e.pointerType==='mouse')tilt=Math.min(1.5,Math.max(.28,tilt+(e.clientY-py)/H*2)); px=e.clientX; py=e.clientY; draw(); });
  const up=()=>{ if(hold===Infinity)hold=performance.now()+6000; }; cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
  cv.addEventListener('keydown',e=>{ const d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key]; if(d){ e.preventDefault(); yaw+=d[0]; tilt=Math.min(1.5,Math.max(.28,tilt+d[1])); hold=performance.now()+8000; draw(); } }); }
// inside Claude the page may not start a download by itself, so there the files go through Claude's own save window; everywhere else these are plain links
if(window.claude&&claude.use){ const D=claude.use('downloads'), say=t=>$('.got').textContent=t; document.querySelectorAll('.files a').forEach(a=>a.addEventListener('click',async e=>{ e.preventDefault(); const name=a.getAttribute('href').split('/').pop(); say('מכין את הקובץ…');
  try{ const d=await D; if(!d)throw{code:'unavailable'}; const r=await fetch(a.href); if(!r.ok)throw{code:'unavailable'}; await d.save({filename:name,data:await r.blob()}); say('הקובץ נשמר.'); }catch(x){ say(x.code==='declined'?'':'ההורדה לא פתוחה לאורחים בתוך Claude. באתר עצמו היא פתוחה לכולם.'); } })); }
window.__more={choose,wear,pick,draw,set view(v){[yaw,tilt]=v;hold=1e12;draw();}};
}
