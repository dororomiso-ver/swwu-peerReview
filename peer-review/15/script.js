const courseIndex = document.querySelector('.course-index');
const stageLinks = [...document.querySelectorAll('.course-index nav a')];
const stages = stageLinks.map(link => document.querySelector(link.hash));
let updatePending = false;

function updateCurrentStage() {
  const readingLine = window.innerHeight * 0.48;
  let currentIndex = 0;

  stages.forEach((stage, index) => {
    if (stage.getBoundingClientRect().top <= readingLine) {
      currentIndex = index;
    }
  });

  courseIndex.dataset.stage = stages[currentIndex].id;

  stageLinks.forEach((link, index) => {
    if (index === currentIndex) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  updateProgramChapter();
  updatePending = false;
}

function scheduleStageUpdate() {
  if (!updatePending) {
    updatePending = true;
    window.requestAnimationFrame(updateCurrentStage);
  }
}

window.addEventListener('scroll', scheduleStageUpdate, { passive: true });
window.addEventListener('resize', scheduleStageUpdate);
window.addEventListener('pageshow', scheduleStageUpdate);

const programGallery = document.querySelector('.program-gallery');
const programSlides = [...programGallery.querySelectorAll('.program-slide')];
const programSelectors = [...document.querySelectorAll('.program-select')];
const programCount = programGallery.querySelector('.program-count');
const programCards = programSelectors.map(button => button.closest('.program-card'));
const compactGallery = window.matchMedia('(max-width: 720px)');
let currentProgramChapter = -1;

function updateProgramChapter() {
  const readingLine = compactGallery.matches
    ? programGallery.getBoundingClientRect().bottom + 36
    : window.innerHeight * 0.48;
  let currentIndex = 0;

  programCards.forEach((card, index) => {
    if (card.getBoundingClientRect().top <= readingLine) {
      currentIndex = index;
    }
  });

  if (currentIndex === currentProgramChapter) return;
  currentProgramChapter = currentIndex;
  const imageIndex = Number(programSelectors[currentIndex].dataset.slide);

  programSlides.forEach((slide, position) => {
    slide.hidden = position !== imageIndex;
  });
  programSelectors.forEach((button, position) => {
    button.setAttribute('aria-pressed', String(position === currentIndex));
  });
  programCount.textContent = `${currentIndex + 1} / ${programCards.length}`;
}

programSelectors.forEach((button, index) => {
  button.addEventListener('click', () => {
    programCards[index].scrollIntoView({ block: 'start' });
  });
});
programGallery.querySelectorAll('[data-direction]').forEach(button => {
  button.addEventListener('click', () => {
    const step = Number(button.dataset.direction);
    const target = (currentProgramChapter + step + programCards.length) % programCards.length;
    programCards[target].scrollIntoView({ block: 'start' });
  });
});

updateCurrentStage();
