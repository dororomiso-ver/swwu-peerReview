(function(){"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var CUR=[["MOTION GRAPHICS","모션그래픽","움직임과 시간으로 이야기를 전달합니다.","타이틀 모션, 인포모션, 영상 효과 등 움직이는 그래픽을 만드는 주요 학습 분야입니다."],
["VIDEO PRODUCTION","영상 콘텐츠 제작","기획부터 촬영, 편집까지 영상을 완성합니다.","콘텐츠 기획, 촬영, 편집, 후반 작업 등 영상 제작 전반을 다루는 주요 학습 분야입니다."],
["3D DESIGN","3D 디자인 및 애니메이션","입체 형태와 공간으로 표현의 폭을 넓힙니다.","3D 모델링, 렌더링, 캐릭터 및 오브젝트 애니메이션을 다루는 주요 학습 분야입니다."],
["UI/UX DESIGN","사용자 경험 및 인터페이스 디자인","사용자 중심으로 화면과 흐름을 설계합니다.","사용자 리서치, 와이어프레임, 프로토타입을 거쳐 앱·웹 화면을 만드는 주요 학습 분야입니다."],
["INTERACTIVE MEDIA","인터랙티브 미디어","사용자의 행동에 반응하는 콘텐츠를 만듭니다.","웹 인터랙션, 체험형 콘텐츠, 미디어 아트 등 참여형 미디어를 다루는 주요 학습 분야입니다."],
["DIGITAL CONTENTS","디지털 콘텐츠 디자인","온라인 채널에 맞는 콘텐츠를 디자인합니다.","SNS, 웹, 모바일 등 디지털 플랫폼용 콘텐츠를 기획하고 제작하는 주요 학습 분야입니다."]];
var CAR=[["모션그래픽 디자이너","움직이는 그래픽과 영상 타이틀, 광고 모션을 제작합니다."],["영상 콘텐츠 디자이너","영상 콘텐츠를 기획하고 촬영·편집하여 완성합니다."],["3D 콘텐츠 디자이너","3D 모델링과 애니메이션으로 입체적인 콘텐츠를 만듭니다."],["UI/UX 디자이너","앱과 서비스의 사용자 경험과 인터페이스를 설계합니다."],["인터랙티브 미디어 디자이너","사용자와 상호작용하는 체험형 미디어를 기획하고 제작합니다."],["디지털 콘텐츠 디자이너","온라인 채널에 맞는 디지털 콘텐츠를 디자인합니다."],["웹디자이너","웹사이트의 화면 디자인과 사용성을 설계하고 구현을 돕습니다."]];
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
$("#cur").innerHTML=CUR.map(function(c,i){return'<li><button aria-expanded="false" aria-controls="d'+i+'"><span class="n">0'+(i+1)+'</span><span class="e">'+c[0]+'</span><span class="k">'+c[1]+'</span></button><div class="d" id="d'+i+'"><div><span class="s">'+c[2]+'</span>'+c[3]+'</div></div></li>'}).join("");
$$("#cur button").forEach(function(b){b.onclick=function(){var li=b.parentNode,o=li.classList.toggle("open");b.setAttribute("aria-expanded",o)}});
$("#car").innerHTML=CAR.map(function(c,i){return'<li><button data-i="'+i+'">'+c[0]+'</button></li>'}).join("");
function sel(b){$$("#car button").forEach(function(x){x.classList.toggle("on",x===b)});$("#car-d").textContent=CAR[b.dataset.i][1]}
$$("#car button").forEach(function(b){["mouseenter","focus","click"].forEach(function(e){b.addEventListener(e,function(){sel(b)})})});
var burger=$(".burger"),nav=$("#nav");
function tg(o){nav.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"메뉴 닫기":"메뉴 열기")}
burger.onclick=function(){tg(!nav.classList.contains("open"))};$$("nav a").forEach(function(a){a.onclick=function(){tg(false)}});
document.addEventListener("keydown",function(e){if(e.key==="Escape")tg(false)});
var links=$$("nav a");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
$$("main section,footer").forEach(function(s){io.observe(s)});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{threshold:.15});
$$(".rv").forEach(function(r){ro.observe(r)});
if(!reduce){var h=$("#hero"),sh=$$(".shape");h.addEventListener("mousemove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;sh.forEach(function(s){var d=+s.dataset.depth;s.style.transform="translate("+x*d+"px,"+y*d+"px)"})})}
$("#totop").onclick=function(){scrollTo({top:0,behavior:reduce?"auto":"smooth"})};
})();
