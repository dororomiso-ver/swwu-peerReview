/* =========================================================
   수원여자대학교 시각디자인과 미디어전공 - main.js
   ========================================================= */
(function () {
  'use strict';

  var VIDEO_ID = 'FI3vtx-Q2_U';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------------------------------------
     1. 메인 배너: YouTube 배경 영상 자동 재생
        - 음소거(muted) 상태여야 브라우저 자동재생 정책 통과
        - controls=0, pointer-events:none 으로 재생버튼/UI 숨김
     --------------------------------------------- */
  var hero = document.querySelector('.hero');
  if (hero) initHero();

  function initHero() {
  var toggleBtn = document.querySelector('.hero__toggle');
  var localVideo = document.querySelector('.hero__local');
  var LOCAL_SRC = 'video/banner.mp4';   // 로컬 대체 영상 경로
  var player = null;
  var useLocal = false;
  var userPaused = false;

  /* 로컬 mp4 재생 (유튜브 사용 불가 시) */
  function startLocalVideo() {
    if (useLocal || !localVideo) return;
    useLocal = true;
    if (player && typeof player.destroy === 'function') { player.destroy(); player = null; }
    hero.classList.add('is-local');
    hero.classList.remove('is-playing');
    localVideo.src = LOCAL_SRC;
    localVideo.addEventListener('playing', function () {
      hero.classList.add('is-playing');
      toggleBtn.hidden = false;
      updateToggle(true);
    });
    localVideo.addEventListener('pause', function () { updateToggle(false); });
    localVideo.addEventListener('error', function () {
      console.warn('[hero] ' + LOCAL_SRC + ' 파일이 없어 포스터 이미지를 표시합니다.');
    });
    if (reduceMotion.matches) { userPaused = true; return; }
    var p = localVideo.play();
    if (p && p.catch) p.catch(function () {});
  }

  function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) { createPlayer(); return; }
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prev === 'function') prev();
      createPlayer();
    };
    var tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  }

  function createPlayer() {
    player = new YT.Player('hero-player', {
      videoId: VIDEO_ID,
      playerVars: {
        autoplay: reduceMotion.matches ? 0 : 1,
        mute: 1,
        controls: 0,
        loop: 1,
        playlist: VIDEO_ID,   // loop 동작에 필요
        playsinline: 1,       // iOS 전체화면 방지
        rel: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        cc_load_policy: 0,
        modestbranding: 1,
        origin: location.protocol.indexOf('http') === 0 ? location.origin : undefined
      },
      events: {
        onReady: onPlayerReady,
        onStateChange: onPlayerStateChange,
        onError: onPlayerError
      }
    });
  }

  // 재생 오류 시 포스터 이미지 유지
  function onPlayerError(e) {
    console.warn('[hero] YouTube 재생 오류 코드: ' + e.data + ' → 로컬 영상으로 전환');
    startLocalVideo();
  }

  function onPlayerReady(e) {
    var iframe = e.target.getIframe();
    // 장식용 영상이므로 보조기기·탭 이동에서 제외
    iframe.setAttribute('title', '미디어디자인전공 배경 영상');
    iframe.setAttribute('tabindex', '-1');
    iframe.setAttribute('aria-hidden', 'true');

    e.target.mute();
    toggleBtn.hidden = false;

    if (reduceMotion.matches) {
      userPaused = true;
      updateToggle(false);
    } else {
      e.target.playVideo();
    }
  }

  function onPlayerStateChange(e) {
    var S = YT.PlayerState;
    if (useLocal) return;
    if (e.data === S.PLAYING) {
      hero.classList.add('is-playing');
      updateToggle(true);
    } else if (e.data === S.ENDED) {
      // 끊김 없는 반복 재생
      player.seekTo(0, true);
      player.playVideo();
    } else if (e.data === S.PAUSED) {
      updateToggle(false);
    }
  }

  function updateToggle(isPlaying) {
    toggleBtn.textContent = isPlaying ? '배경 영상 일시정지' : '배경 영상 재생';
    toggleBtn.setAttribute('aria-pressed', String(!isPlaying));
  }

  toggleBtn.addEventListener('click', function () {
    if (useLocal) {
      userPaused = !localVideo.paused;
      if (localVideo.paused) localVideo.play(); else localVideo.pause();
      return;
    }
    if (!player) return;
    if (player.getPlayerState() === YT.PlayerState.PLAYING) {
      userPaused = true;
      player.pauseVideo();
    } else {
      userPaused = false;
      player.playVideo();
    }
  });

  // 탭이 다시 보일 때 자동 재생 복구 (사용자가 직접 멈춘 경우 제외)
  document.addEventListener('visibilitychange', function () {
    if (userPaused || document.hidden) return;
    if (useLocal) { localVideo.play().catch(function () {}); return; }
    if (player && typeof player.playVideo === 'function') player.playVideo();
  });

  {
    // file:// 로 열면 유튜브가 재생을 막으므로(오류 153) 바로 로컬 영상 사용
    if (location.protocol === 'file:') {
      startLocalVideo();
    } else {
      loadYouTubeAPI();
      // 네트워크 차단 등으로 10초 안에 재생이 안 되면 로컬 영상으로 전환
      setTimeout(function () {
        if (!hero.classList.contains('is-playing') && !userPaused) startLocalVideo();
      }, 10000);
    }
  }
  } // initHero

  /* ---------------------------------------------
     2. 모바일 내비게이션 토글
     --------------------------------------------- */
  var navToggle = document.querySelector('.nav-toggle');
  var gnb = document.getElementById('gnb');
  var navLabel = navToggle.querySelector('.sr-only');

  function setNav(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    navLabel.textContent = open ? '주 메뉴 닫기' : '주 메뉴 열기';
    gnb.classList.toggle('is-open', open);
  }

  navToggle.addEventListener('click', function () {
    setNav(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  // ESC 로 닫고 포커스 복귀
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && gnb.classList.contains('is-open')) {
      setNav(false);
      navToggle.focus();
    }
  });

  // 메뉴 링크 선택 시 닫기
  gnb.addEventListener('click', function (e) {
    if (e.target.closest('a')) setNav(false);
  });

  // 데스크톱 폭으로 돌아오면 초기화
  window.matchMedia('(min-width: 1025px)').addEventListener('change', function (mq) {
    if (mq.matches) setNav(false);
  });

  /* ---------------------------------------------
     3. 작품 갤러리 세로 슬라이드 (무한 반복)
        - 원본 뒤에 복제본을 붙여 끊김 없이 순환
        - 복제본은 aria-hidden 으로 보조기기에서 제외
     --------------------------------------------- */
  var gallery = document.querySelector('.gallery');
  if (gallery) {
    var list = gallery.querySelector('.gallery__list');
    var originals = Array.prototype.slice.call(list.children);
    var total = originals.length;
    var prevBtn = gallery.querySelector('.gallery__btn--prev');
    var nextBtn = gallery.querySelector('.gallery__btn--next');
    var status = gallery.querySelector('.gallery__status');
    var VISIBLE = 3;
    var index = 0;
    var busy = false;

    // 보이는 개수만큼 복제본 추가
    for (var c = 0; c < VISIBLE; c++) {
      var clone = originals[c % total].cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.classList.add('is-clone');
      clone.querySelector('img').setAttribute('alt', '');
      list.appendChild(clone);
    }
    var items = list.children;

    function offsetOf(i) {
      return items[i].offsetTop - items[0].offsetTop;
    }

    function setPosition(i, animate) {
      list.style.transition = animate ? '' : 'none';
      list.style.transform = 'translateY(' + (-offsetOf(i)) + 'px)';
      if (!animate) { void list.offsetHeight; list.style.transition = ''; }
    }

    function announce() {
      var current = (index % total) + 1;
      status.textContent = '전체 ' + total + '개 작품 중 ' + current + '번째 작품이 맨 위에 표시됩니다.';
    }

    function move(step) {
      if (busy || total < 2) return;
      // 처음에서 이전: 복제본 위치로 순간 이동 후 애니메이션
      if (step < 0 && index === 0) {
        index = total;
        setPosition(index, false);
      }
      index += step;
      busy = true;
      setPosition(index, !reduceMotion.matches);
      if (reduceMotion.matches) done();
      announce();
    }

    function done() {
      busy = false;
      // 복제본 구간에 도달하면 원본 위치로 순간 이동
      if (index >= total) {
        index -= total;
        setPosition(index, false);
      }
    }

    list.addEventListener('transitionend', function (e) {
      if (e.target === list && e.propertyName === 'transform') done();
    });

    // 클릭 피드백: 파란 배경 상태를 잠시 유지
    function flash(btn) {
      btn.classList.add('is-active');
      clearTimeout(btn._flashTimer);
      btn._flashTimer = setTimeout(function () { btn.classList.remove('is-active'); }, 300);
    }

    prevBtn.addEventListener('click', function () { flash(prevBtn); move(-1); });
    nextBtn.addEventListener('click', function () { flash(nextBtn); move(1); });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { setPosition(index, false); }, 150);
    });

    setPosition(0, false);
  }

  /* ---------------------------------------------
     4. 교과목소개: 학년 필터
     --------------------------------------------- */
  var filterBtns = document.querySelectorAll('.cur__filter-btn');
  if (filterBtns.length) {
    var groups = document.querySelectorAll('.cur__table tbody');
    var curStatus = document.getElementById('cur-status');

    Array.prototype.forEach.call(filterBtns, function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        var count = 0;
        Array.prototype.forEach.call(filterBtns, function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        Array.prototype.forEach.call(groups, function (g) {
          var show = f === 'all' || g.getAttribute('data-year') === f;
          g.hidden = !show;
          if (show) count += g.rows.length;
        });
        curStatus.textContent = btn.textContent + ' 교과목 ' + count + '개를 표시합니다.';
      });
    });
  }

  /* ---------------------------------------------
     5. 작품갤러리: 라이트박스
        - <dialog>.showModal(): 포커스 가두기 · ESC 닫기 기본 지원
        - 닫기 버튼 또는 배경(이미지 바깥) 클릭 시 닫힘
        - ← → 키로 이전/다음 사진
     --------------------------------------------- */
  var lightbox = document.querySelector('.lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    var thumbs = document.querySelectorAll('.photo-grid__btn');
    var lbImg = lightbox.querySelector('.lightbox__img');
    var lbCap = lightbox.querySelector('.lightbox__caption');
    var lbIndex = 0;
    var lastTrigger = null;

    function showPhoto(i) {
      lbIndex = (i + thumbs.length) % thumbs.length;
      var t = thumbs[lbIndex];
      var thumbImg = t.querySelector('img');
      lbImg.src = t.getAttribute('data-full');
      lbImg.width = t.getAttribute('data-w');
      lbImg.height = t.getAttribute('data-h');
      lbImg.alt = thumbImg.alt;
      lbCap.textContent = (lbIndex + 1) + ' / ' + thumbs.length;
    }

    function openLightbox(i, trigger) {
      lastTrigger = trigger;
      showPhoto(i);
      lightbox.showModal();
      document.body.classList.add('is-locked');
      lightbox.querySelector('.lightbox__close').focus();
    }

    function closeLightbox() {
      if (lightbox.open) lightbox.close();
    }

    lightbox.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
      lbImg.removeAttribute('src');
      if (lastTrigger) lastTrigger.focus();   // 연 썸네일로 포커스 복귀
    });

    Array.prototype.forEach.call(thumbs, function (btn, i) {
      btn.addEventListener('click', function () { openLightbox(i, btn); });
    });

    lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox__prev').addEventListener('click', function () { showPhoto(lbIndex - 1); });
    lightbox.querySelector('.lightbox__next').addEventListener('click', function () { showPhoto(lbIndex + 1); });

    // 배경 클릭 시 닫기: 클릭 대상이 dialog 자체(이미지·버튼 바깥)일 때
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showPhoto(lbIndex - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showPhoto(lbIndex + 1); }
    });
  }

  /* ---------------------------------------------
     6. TOP 버튼: 일정 높이 이상 스크롤 시 노출
     --------------------------------------------- */
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    var SHOW_AT = 400;   // 이 높이(px) 이상 내려가면 표시
    var ticking = false;

    function updateToTop() {
      toTop.classList.toggle('is-visible', window.scrollY > SHOW_AT);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(updateToTop); ticking = true; }
    }, { passive: true });
    updateToTop();

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      // 키보드 사용자를 위해 페이지 맨 앞(본문 바로가기)으로 포커스 이동
      var skip = document.querySelector('.skip-link');
      if (skip) skip.focus({ preventScroll: true });
    });
  }
})();
