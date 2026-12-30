(function(){
const $=s=>document.querySelector(s), main=$('#main'), side=$('#sidebar');
const {pages,playUrl}=window.SITE, imgs=window.IMAGES;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt)e.textContent=txt;return e};
const order=[...pages].sort((a,b)=>(a.id==='home'?0:+a.no)-(b.id==='home'?0:+b.no));

/* 圖片或占位圖 */
function picture(id,small){
  const d=imgs.find(i=>i.id===id)||{title:id,url:'',alt:id};
  const hold=()=>{const p=el('div','pic',d.title+(d.url?'｜圖片載入失敗':'｜圖片待補'));p.setAttribute('role','img');p.setAttribute('aria-label',d.alt+'（占位圖）');return p};
  if(!/^(https:\/\/|img\/|data:image\/)/.test(d.url)) return hold();
  const m=el('img','pic');m.alt=d.alt;m.loading='lazy';m.width=d.w||800;m.height=d.h||600;
  m.onerror=()=>m.replaceWith(hold());m.src=small&&d.url.startsWith('img/')?d.url.replace('img/','img/thumb/'):d.url;return m;
}

side.innerHTML=order.map(p=>`<a href="#${p.id}"><span>${p.no}</span>${p.title}</a>`).join('');

function home(){
  const start=/^https:\/\//.test(playUrl)
    ?`<a class="cta" href="${playUrl}" rel="noopener" target="_blank">開始遊玩</a>`
    :'<span class="cta empty">開始遊玩（連結待填）</span>';
  const link=(id,t,d)=>`<a class="card" href="#${id}"><h3>${t}</h3><p>${d}</p></a>`;
  return `<div class="hero"><div data-img="087"></div><div class="plaque"><p class="eyebrow">晚清魯鎮 · 互動劇情遊戲</p><h1>孔乙己：<br>這次本小姐可沒死！</h1>
  <p>走進魯鎮，在咸亨酒店遇見那位嘴硬、好面子的女讀書人。她的命運，未必只有原作那一種。</p>
  ${start}<a class="cta" href="#beginner">新手教學</a><a class="cta alt" href="#intro">認識作品</a></div></div>
  <section><h2>作品特色</h2><div class="grid">${link('guide','三種開局','店小二、孔乙己，或自創角色')}${link('map','探索魯鎮','從咸亨酒店走向街巷')}${link('endings','十種結局','第 31 天揭曉命運')}</div></section>
  <section><h2>角色與場景精選</h2><div class="grid"><a class="card" href="#characters"><div data-img="01"></div><h3>孔乙己</h3></a><a class="card" href="#map"><div data-img="075"></div><h3>咸亨酒店</h3></a><a class="card" href="#map"><div data-img="079"></div><h3>石橋河道</h3></a></div></section>
  <section><h2>最新公告</h2><article class="card"><span class="tag">第一版預覽</span><p>網站架構完成，設定與圖片陸續補充。</p></article></section>
  <section><h2>全部分類</h2><div class="grid">${order.filter(p=>p.id!=='home').map(p=>link(p.id,p.title,p.no)).join('')}</div></section>`;
}

/* 藝廊與燈箱 */
let list=[],idx=0;
const box=$('#lightbox');
function gallery(root){
  const bar=el('div','anchors'), grid=el('div','grid');
  const names=['立繪','表情','動作','NPC','場景','物品','事件','結局','全部（不含結局）'];
  const warn=el('p','spoiler','劇透警告：以下是十種結局的 CG。');
  const show=cat=>{
    list=imgs.filter(i=>cat.startsWith('全部')?i.group!=='結局':i.group===cat);
    warn.hidden=cat!=='結局';
    grid.replaceChildren(...list.map((d,n)=>{const b=el('button','thumb');b.append(picture(d.id,true),el('span','cap',d.id+'　'+d.title));b.onclick=()=>{idx=n;draw();box.showModal()};return b}));
    bar.querySelectorAll('button').forEach(b=>{const on=b.textContent===cat;b.setAttribute('aria-pressed',on);b.style.background=on?'var(--accent-soft)':''});
  };
  names.forEach(c=>{const b=el('button','',c);b.onclick=()=>show(c);bar.append(b)});
  root.append(bar,warn,grid);show('立繪');
}
function draw(){const d=list[idx];$('#lbImg').replaceChildren(picture(d.id));$('#lbCap').textContent=`${d.title}（${idx+1}／${list.length}）${d.note?'　'+d.note:''}`}
const step=n=>{idx=(idx+n+list.length)%list.length;draw()};
$('#lbPrev').onclick=()=>step(-1);$('#lbNext').onclick=()=>step(1);$('#lbClose').onclick=()=>box.close();
box.addEventListener('click',e=>{if(e.target===box)box.close()});
box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});

let io;
function render(focus){
  const id=location.hash.slice(1), p=pages.find(x=>x.id===id)||pages.find(x=>x.id==='home');
  if(box.open)box.close();
  main.style.animation='none';void main.offsetWidth;main.style.animation='';
  main.innerHTML=p.id==='home'?home():`<p class="eyebrow">分類 ${p.no}</p><h1>${p.title}</h1>${p.body}`;
  main.querySelectorAll('[data-img]').forEach(n=>n.replaceWith(picture(n.dataset.img,n.dataset.img!=='087')));
  const g=$('#gallery');if(g)gallery(g);
  /* 頁內次級導覽 */
  const heads=[...main.querySelectorAll('h2')];
  if(p.id!=='home'&&heads.length>1){
    const nav=el('nav','anchors');nav.setAttribute('aria-label','本頁段落');
    heads.forEach(h=>{const b=el('button','',h.textContent);b.onclick=()=>h.scrollIntoView({behavior:reduce.matches?'auto':'smooth'});nav.append(b)});
    main.querySelector('h1').after(nav);
  }
  side.querySelectorAll('a').forEach(a=>a.getAttribute('href')==='#'+p.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  io&&io.disconnect();
  if('IntersectionObserver'in window&&!reduce.matches){
    io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
    main.querySelectorAll('section').forEach(s=>{s.classList.add('reveal');io.observe(s)});
  }
  document.title=(p.id==='home'?'':p.title+'｜')+'孔乙己：這次本小姐可沒死！';
  scrollTo(0,0);if(focus)main.focus({preventScroll:true});
}
const menu=$('#menuBtn'), scrim=$('#scrim');
function setMenu(open){side.classList.toggle('open',open);scrim.hidden=!open;menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>setMenu(!side.classList.contains('open'));
scrim.onclick=()=>setMenu(false);
side.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
$('#skip').onclick=e=>{e.preventDefault();main.focus()};
const top_=$('#toTop');
addEventListener('scroll',()=>top_.hidden=scrollY<400,{passive:true});
top_.onclick=()=>scrollTo({top:0,behavior:reduce.matches?'auto':'smooth'});
addEventListener('hashchange',()=>render(true));
render(false);
})();
