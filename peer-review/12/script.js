const COURSES = [
  { grade: "1", track: "character", tag: "1학년 · 기초", title: "아이디어발상 & 캐릭터디자인", desc: "발상 전환 훈련과 기초 드로잉을 통해 시각적 콘셉트와 캐릭터 조형을 구성합니다." },
  { grade: "1", track: "uxui", tag: "1학년 · 기초", title: "디지털그래픽 & 타이포그래피", desc: "화면 기반 레이아웃과 서체 위계, 컬러 시스템을 체계적으로 익힙니다." },
  { grade: "2", track: "uxui", tag: "2학년 · 핵심", title: "UX/UI 디자인 & 웹퍼블리싱", desc: "사용자 흐름 설계, 프로토타이핑, 마크업·스타일 구현으로 인터페이스를 완성합니다." },
  { grade: "2", track: "character", tag: "2학년 · 핵심", title: "캐릭터애니메이션 & 엔터테인먼트", desc: "캐릭터 움직임 연출과 스토리·세계관 기반 콘텐츠 제작을 학습합니다." },
  { grade: "2", track: "motion", tag: "2학년 · 핵심", title: "모션그래픽 기초", desc: "키프레임과 타이밍을 활용해 그래픽 요소에 역동적인 리듬을 부여합니다." },
  { grade: "3", track: "motion", tag: "3학년 · 심화", title: "미디어 영상 & 콘텐츠 제작", desc: "기획·촬영·편집·모션 연출을 결합해 완결성 있는 영상 콘텐츠를 만듭니다." },
  { grade: "3", track: "brand", tag: "3학년 · 심화", title: "캡스톤디자인 & 브랜드 패키지", desc: "산학·전시 주제로 브랜드 시스템과 패키지·전시 결과물을 도출합니다." },
  { grade: "4", track: "uxui", tag: "4학년 · 심화", title: "차세대 UX/UI & 인터랙티브", desc: "실감형 인터페이스와 사용자 경험 프로젝트를 고도화합니다." },
  { grade: "4", track: "brand", tag: "4학년 · 심화", title: "융합 미디어 & 포트폴리오", desc: "영상·브랜딩·3D 역량을 통합해 실무형 포트폴리오로 정리합니다." }
];

const SHOWCASE_ITEMS = [
  {
    tag: "UX/UI · DIGITAL SERVICE",
    title: "메디네비 병원 안내 서비스 UI",
    desc: "병원 방문자의 이동과 진료 정보 확인을 돕는 모바일 UX/UI 프로젝트입니다.",
    badges: ["UX Flow", "Mobile UI", "Wayfinding", "Prototype"],
    image: "assets/ui-medinavi.jpg",
    video: ""
  },
  {
    tag: "GRAPHIC · EDITORIAL",
    title: "전쟁 이후의 기억 그래픽 포스터",
    desc: "신문 질감과 겹치는 원형 그래픽, 강한 대비를 활용한 편집·포스터 작업입니다.",
    badges: ["Poster", "Typography", "Editorial", "Graphic"],
    image: "assets/poster-editorial.png",
    video: ""
  },
  {
    tag: "GRAPHIC · EXPERIMENTAL",
    title: "팝 그래픽 포스터",
    desc: "핑크 컬러와 하프톤 패턴, 분해된 오브제를 활용한 실험적인 그래픽 포스터입니다.",
    badges: ["Poster", "Halftone", "Color", "Composition"],
    image: "assets/poster-pink.png",
    video: ""
  },
  {
    tag: "BRANDING · IDENTITY",
    title: "휘음 전통주 브랜드 그래픽",
    desc: "지역의 풍경과 전통주 경험을 연결한 브랜드 비주얼 및 패키지 디자인입니다.",
    badges: ["Brand Identity", "Illustration", "Packaging", "Graphic"],
    image: "assets/brand-landscape.jpg",
    video: ""
  },
  {
    tag: "BRANDING · PACKAGE",
    title: "휘음 패키지 비주얼",
    desc: "매화 일러스트와 여백을 활용해 브랜드의 분위기를 담은 패키지 디자인입니다.",
    badges: ["Package", "Pattern", "Visual System", "Mockup"],
    image: "assets/brand-blossom.jpg",
    video: ""
  },
  {
    tag: "EXHIBITION · GRADUATION",
    title: "졸업전시 브랜드 부스 디테일",
    desc: "실제 졸업전시 현장에서 촬영한 브랜드 패키지와 디스플레이 확대 이미지입니다.",
    badges: ["Exhibition", "Display", "Package", "Graduation"],
    image: "assets/exhibition-booth.jpg",
    video: ""
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const scrollGauge = document.getElementById("scrollGauge");
  const lightCanvas = document.getElementById("lightCanvas");
  const heroParallax = document.getElementById("heroParallax");
  const topbar = document.getElementById("topbar");
  const menuBtn = document.getElementById("menuBtn");
  const gnb = document.getElementById("gnb");
  const courseList = document.getElementById("courseList");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const showcaseGrid = document.getElementById("showcaseGrid");
  const modal = document.getElementById("detailModal");
  const modalX = document.getElementById("modalX");

  // 1. 빛처럼 번지는 커서 궤적 캔버스 (점점점 도트 제거, 이어지는 광선 & 글로우)
  const ctx = lightCanvas?.getContext("2d");
  const points = [];
  const MAX_POINTS = 28;
  let pointerX = -200;
  let pointerY = -200;
  let smoothX = pointerX;
  let smoothY = pointerY;
  let isInteractiveHover = false;

  function resizeCanvas() {
    if (!lightCanvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lightCanvas.width = window.innerWidth * dpr;
    lightCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  if (lightCanvas && ctx && window.innerWidth > 768) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("mousemove", (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (smoothX < 0 || smoothY < 0) {
        smoothX = pointerX;
        smoothY = pointerY;
      }
    });

    document.addEventListener("mouseleave", () => {
      pointerX = -200;
      pointerY = -200;
    });

    document.querySelectorAll("a, button, .work-card").forEach((el) => {
      el.addEventListener("mouseenter", () => { isInteractiveHover = true; });
      el.addEventListener("mouseleave", () => { isInteractiveHover = false; });
    });

    function renderLightTrail() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (pointerX >= 0 && pointerY >= 0) {
        smoothX += (pointerX - smoothX) * 0.36;
        smoothY += (pointerY - smoothY) * 0.36;

        points.push({ x: smoothX, y: smoothY, life: 1 });
        if (points.length > MAX_POINTS) {
          points.shift();
        }
      }

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.045;
        if (points[i].life <= 0) {
          points.splice(i, 1);
        }
      }

      if (points.length > 1) {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalCompositeOperation = "lighter";

        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const ratio = i / points.length;
          const alpha = ratio * p1.life * 0.55;
          if (alpha <= 0.01) continue;

          const grad = ctx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
          grad.addColorStop(0, `rgba(126, 46, 141, ${alpha * 0.55})`);
          grad.addColorStop(0.5, `rgba(216, 17, 40, ${alpha * 0.85})`);
          grad.addColorStop(1, `rgba(255, 214, 51, ${alpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = (isInteractiveHover ? 14 : 9) * ratio + 1.5;
          ctx.shadowColor = "rgba(245, 184, 0, 0.55)";
          ctx.shadowBlur = isInteractiveHover ? 24 : 16;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }

        const head = points[points.length - 1];
        if (head) {
          const glowRadius = isInteractiveHover ? 34 : 24;
          const radial = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, glowRadius);
          radial.addColorStop(0, `rgba(255, 240, 170, ${0.75 * head.life})`);
          radial.addColorStop(0.45, `rgba(216, 17, 40, ${0.32 * head.life})`);
          radial.addColorStop(1, "rgba(126, 46, 141, 0)");

          ctx.fillStyle = radial;
          ctx.beginPath();
          ctx.arc(head.x, head.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      requestAnimationFrame(renderLightTrail);
    }

    renderLightTrail();
  }

  // 2. 스크롤 방향 감지(내릴 때 / 올릴 때) + 게이지 + 패럴랙스 + 섹션 하이라이트
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".gnb-link");
  const scrollBands = document.querySelectorAll(".scroll-band");
  let lastY = window.scrollY;
  let scrollResetTimer = null;

  function updateScrollEffects() {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollGauge) {
      scrollGauge.style.width = `${maxScroll > 0 ? (y / maxScroll) * 100 : 0}%`;
    }
    if (topbar) {
      topbar.classList.toggle("solid", y > 40);
    }

    if (y > lastY + 2) {
      document.body.classList.add("scrolling-down");
      document.body.classList.remove("scrolling-up");
    } else if (y < lastY - 2) {
      document.body.classList.add("scrolling-up");
      document.body.classList.remove("scrolling-down");
    }
    lastY = y;

    clearTimeout(scrollResetTimer);
    scrollResetTimer = setTimeout(() => {
      document.body.classList.remove("scrolling-down", "scrolling-up");
    }, 280);

    if (heroParallax) {
      const shift = Math.min(90, y * 0.16);
      heroParallax.style.setProperty("--scroll-shift", `${shift}px`);
    }

    scrollBands.forEach((band) => {
      const rect = band.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 60) {
        band.classList.add("in-view");
      }
    });

    let currentId = "";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  updateScrollEffects();

  // 3. 3D 틸트 효과
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  });

  // 4. 모바일 메뉴
  menuBtn?.addEventListener("click", () => gnb?.classList.toggle("open"));
  navLinks.forEach((link) => link.addEventListener("click", () => gnb?.classList.remove("open")));

  // 5. 교육과정 렌더링 & 필터링
  function renderCourses({ grade = "all", track = "all" } = {}) {
    if (!courseList) return;
    const list = COURSES.filter((item) => {
      const matchGrade = grade === "all" || item.grade === grade;
      const matchTrack = track === "all" || item.track === track;
      return matchGrade && matchTrack;
    });

    courseList.innerHTML = list.map((c) => `
      <article class="course-card">
        <div class="course-image-wrap">
          <img src="${c.track === "uxui" ? "assets/ui-medinavi.jpg" : c.track === "motion" ? "assets/poster-editorial.png" : c.track === "character" ? "assets/mascot.png" : "assets/brand-landscape.jpg"}" alt="${c.title} 관련 작업 이미지" loading="lazy" />
        </div>
        <div class="course-card-content">
        <div class="course-meta">
          <span>${c.tag}</span>
          <span>${c.track.toUpperCase()}</span>
        </div>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        </div>
      </article>
    `).join("");
  }

  renderCourses({ grade: "all" });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCourses({ grade: btn.dataset.grade });
    });
  });

  document.querySelectorAll("[data-filter-track]").forEach((trackBtn) => {
    trackBtn.addEventListener("click", () => {
      const track = trackBtn.dataset.filterTrack;
      filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.grade === "all"));
      renderCourses({ grade: "all", track });
      document.getElementById("curriculum")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 6. 쇼케이스 카드 & 상세 모달
  if (showcaseGrid) {
    showcaseGrid.innerHTML = SHOWCASE_ITEMS.map((item, i) => `
      <article class="work-card" data-idx="${i}">
        <div class="work-thumb">
          <img src="${item.image}" alt="${item.title}" />
        </div>
        <div class="work-body">
          <span>${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </article>
    `).join("");

    showcaseGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".work-card");
      if (!card || !modal) return;
      const data = SHOWCASE_ITEMS[Number(card.dataset.idx)];
      if (!data) return;

      const visual = document.getElementById("modalVisual");
      if (visual) {
        visual.innerHTML = data.video
          ? `<video controls autoplay><source src="${data.video}" type="video/mp4" /></video>`
          : `<img src="${data.image}" alt="${data.title}" />`;
      }
      document.getElementById("modalTag").innerText = data.tag;
      document.getElementById("modalTitle").innerText = data.title;
      document.getElementById("modalDesc").innerText = data.desc;
      document.getElementById("modalBadges").innerHTML = data.badges.map((b) => `<span>${b}</span>`).join("");

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  }

  function closeDetailModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    const visual = document.getElementById("modalVisual");
    if (visual) visual.innerHTML = "";
  }

  modalX?.addEventListener("click", closeDetailModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeDetailModal();
  });
});