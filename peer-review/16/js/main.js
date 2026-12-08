// =========================================
// 수원여자대학교 미디어디자인전공 소개 사이트
// =========================================

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

// ---------- 1. 모바일 메뉴 ----------
const menuBtn = $('#menuBtn');
const nav = $('#nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
$$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ---------- 2. 스크롤: 진행바, 헤더, 현재 메뉴, 맨 위로 버튼 ----------
const header = $('#header');
const progress = $('#progress');
const guide = $('#guide');
const sections = $$('main section[id]');
const navLinks = $$('a', nav);

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  header.classList.toggle('is-scrolled', y > 10);
  guide.classList.toggle('is-shown', y > 500);

  let current = '';
  sections.forEach(sec => { if (y >= sec.offsetTop - 160) current = sec.id; });
  navLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- 3. 탭 공통: 클릭 + 키보드 좌우 화살표 ----------
function makeTabs(tabs, onSelect) {
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => onSelect(tab));
    tab.addEventListener('keydown', e => {
      const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      const next = tabs[(i + dir + tabs.length) % tabs.length];
      onSelect(next);
      next.focus();
    });
  });
}
function setActive(tabs, active) {
  tabs.forEach(t => {
    const on = t === active;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
  });
}

// ---------- 4. 교육과정 학년 탭 ----------
const yearTabs = $$('.tab');
const yearPanels = $$('.panel');
function showYear(tab) {
  setActive(yearTabs, tab);
  yearPanels.forEach(p => {
    const on = p.dataset.panel === tab.dataset.year;
    p.classList.toggle('is-active', on);
    p.hidden = !on;
  });
}
makeTabs(yearTabs, showYear);

// ---------- 5. 전공 분야 탭 → 교육과정 ★ 연동 ----------
const fieldTabs = $$('.field');
const fieldPanels = $$('.fpanel');
const allChips = $$('.panel .chips li');
const fieldName = $('#dreamName');

function showField(tab) {
  setActive(fieldTabs, tab);
  let panel;
  fieldPanels.forEach(p => {
    const on = p.id === tab.getAttribute('aria-controls');
    p.classList.toggle('is-active', on);
    p.hidden = !on;
    if (on) panel = p;
  });

  // 이 분야 과목을 교육과정 표에 ★로 표시
  const courses = new Set($$('[data-course]', panel).map(li => li.dataset.course));
  allChips.forEach(li => li.classList.toggle('star', courses.has(li.textContent.trim())));
  fieldName.textContent = `(${panel.dataset.name})`;

  try { localStorage.setItem('swwuField', tab.id); } catch (e) {}
}
makeTabs(fieldTabs, showField);

// 처음 열 때: 지난번에 본 분야, 없으면 첫 번째 분야
let firstField = fieldTabs[0];
try {
  const saved = document.getElementById(localStorage.getItem('swwuField'));
  if (saved && fieldTabs.includes(saved)) firstField = saved;
} catch (e) {}
showField(firstField);

// "교육과정 표에서 ★ 과목 보기" → 첫 ★ 과목이 있는 학년을 열기
$$('.fpanel__link[href="#curriculum"]').forEach(link => {
  link.addEventListener('click', () => {
    const firstStar = allChips.find(li => li.classList.contains('star'));
    if (!firstStar) return;
    const year = firstStar.closest('.panel').dataset.panel;
    showYear(yearTabs.find(t => t.dataset.year === year));
  });
});

// ---------- 6. 아코디언: 하나 열면 나머지 닫기 ----------
const faqs = $$('.faq__item');
faqs.forEach(it => it.addEventListener('toggle', () => {
  if (it.open) faqs.forEach(o => { if (o !== it) o.open = false; });
}));

// ---------- 7. 스크롤하면 부드럽게 나타나기 ----------
const revealTargets = $$(
  '.section__head, .goals, .fields, .fpanel.is-active, .semester, .photos, .building, .rental, .card, .intern, .exhibit, .team, .faq__item, .contact__text'
);
revealTargets.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(el => io.observe(el));
