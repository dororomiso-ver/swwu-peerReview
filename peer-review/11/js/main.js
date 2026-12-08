// 분야별 카드 필터: 선택 상태와 보이는 카드 동기화
const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work');
filters.forEach(function (button) {
  button.addEventListener('click', function () {
    filters.forEach(function (item) {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    works.forEach(function (work) {
      work.hidden = button.dataset.filter !== 'all' && work.dataset.category !== button.dataset.filter;
    });
  });
});
// 서버 전송 없이 브라우저 내에서 관심 분야별 안내
const recommendations = {
  graphic: '추천 진로: 브랜드 디자이너 · 그래픽 디자이너 / 관련 교과목: 브랜드디자인, 편집디자인, 타이포그래피',
  digital: '추천 진로: UX/UI 디자이너 · 웹디자이너 / 관련 교과목: 웹디자인, 웹퍼블리싱, 사용자경험디자인',
  motion: '추천 진로: 모션그래픽 디자이너 · 영상디자이너 / 관련 교과목: 모션그래픽, 3D 그래픽스, 영상편집디자인',
  character: '추천 진로: 캐릭터 디자이너 · 일러스트레이터 / 관련 교과목: 캐릭터디자인, 일러스트레이션, 캐릭터애니메이션'
};
document.querySelector('#interest-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const value = document.querySelector('#interest').value;
  document.querySelector('#result').textContent = recommendations[value] || '관심 분야를 선택해 주세요.';
});
