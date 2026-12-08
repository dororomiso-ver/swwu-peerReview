/* 공통 스크립트 */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
requestAnimationFrame(()=>document.body.classList.add('ready'));addEventListener('pageshow',()=>document.body.classList.add('ready'));
// 페이지 전환
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.remove('ready');document.body.classList.add('leave');setTimeout(()=>location.href=a.href,280)}));
// 첫 화면(히어로) 벗어나면 헤더/로고를 밝은 배경용으로 전환
if(document.body.classList.contains('dk')){const hero=$('.hero'),chk=()=>document.body.classList.toggle('past',scrollY>(hero?hero.offsetHeight:innerHeight)-80);chk();addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk)}
// 햄버거
const bg=$('#bg'),nav=$('#nav');bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
// 스크롤 등장
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(el=>io.observe(el));
// 히어로 영상 실패 시 포스터 유지
const hv=$('#hv');if(hv){hv.addEventListener('error',()=>hv.remove(),true);const s=$('source',hv);s&&s.addEventListener('error',()=>hv.remove());hv.play&&hv.play().catch(()=>{})}
// 확대 보기
const lb=$('#lb');const open=(src,t,d,sm)=>{$('img',lb).style.cssText=sm?'max-width:300px;margin:0 auto':'';$('img',lb).src=src;$('img',lb).alt=t;$('h3',lb).textContent=t;$('p',lb).textContent=d;lb.showModal()};
$$('[data-zoom]').forEach(el=>{el.addEventListener('click',()=>open(el.dataset.src,el.dataset.title,el.dataset.desc));el.addEventListener('keydown',e=>{if(e.key==='Enter')el.click()})});
$('.x',lb).onclick=()=>lb.close();lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
$$('[data-pf]').forEach(b=>b.onclick=()=>{const[n,r,f,c]=b.dataset.pf.split('|');const img=$('img',b.closest('article'));open(img.src,n+' '+r,'연구분야: '+f+' / 담당과목: '+c,1)});
// 포트폴리오 필터
$$('.flt button').forEach(b=>b.onclick=()=>{$$('.flt button').forEach(x=>x.classList.toggle('on',x===b));$$('.pi').forEach(p=>p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f))});
// 공지사항 (예시 데이터: 이곳을 수정)
const nl=$('#nl');if(nl){const D=[['공지사항','2025학년도 1학기 수강신청 안내','2025.05.16',1],['행사안내','졸업작품전시회 일정 안내','2025.05.12',1],['공지사항','디자인 공모전 수상 안내','2025.05.08'],['공지사항','학과 사무실 운영 안내','2025.05.01'],['입학안내','2025학년도 전공체험 프로그램 안내','2025.04.28'],['행사안내','모션그래픽 특강 안내','2025.04.20']];let tab='전체';
const draw=()=>{const q=$('#q').value.trim().toLowerCase();nl.innerHTML='';const r=D.filter(d=>(tab==='전체'||d[0]===tab)&&d[1].toLowerCase().includes(q));$('#ne').hidden=r.length>0;r.forEach(d=>{const li=document.createElement('li');li.innerHTML=`<button><span class="ty">${d[0]}</span><span class="t">${d[3]?'<span class="lb">NEW</span> ':''}${d[1]}</span><time>${d[2]}</time></button>`;li.firstChild.onclick=()=>open('images/notice-main.jpg',d[1],'['+d[0]+'] '+d[2]+' · 예시 게시글입니다. 실제 공지 내용으로 교체하세요.');nl.appendChild(li)})};
$$('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));draw()});$('#q').oninput=draw;$('#sf').onsubmit=e=>{e.preventDefault();draw()};draw()}
// FAQ
$$('.q button').forEach(b=>b.onclick=()=>{const a=document.getElementById(b.getAttribute('aria-controls')),o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);a.hidden=o});
})();