// 맛 지표 점 그리기 (data-v: 0~5)
document.querySelectorAll('.dots').forEach((el) => {
  const v = Number(el.dataset.v) || 0;
  for (let i = 1; i <= 5; i++) {
    const b = document.createElement('b');
    if (i <= v) b.className = 'on';
    el.appendChild(b);
  }
  el.setAttribute('aria-label', `5점 중 ${v}점`);
});

// 커피 종류 필터
const filters = document.querySelectorAll('.filter');
const drinks = document.querySelectorAll('.drink');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', b === btn);
    });
    const f = btn.dataset.filter;
    drinks.forEach((d) => d.classList.toggle('hidden', f !== 'all' && d.dataset.cat !== f));
  });
});

// 모바일 메뉴 열고 닫기
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// 현재 보고 있는 섹션의 메뉴 강조
const links = [...nav.querySelectorAll('a')];
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((a) => a.classList.toggle('current', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['menu', 'taste', 'origin', 'roast', 'credits'].forEach((id) => {
  const s = document.getElementById(id);
  if (s) io.observe(s);
});
