const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open'); burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}
const featureSlides = [
  { title: 'iPhone 16 Pro', text: 'Кнопка управления камерой, тихие обновления и главный вопрос: стоит ли переходить с 15 Pro?', image: 'img/iphone-16-pro.jpg', alt: 'iPhone 16 Pro' },
  { title: 'iPad Pro на M4', text: 'OLED, тонкий корпус и вопрос: может ли iPad заменить ноутбук?', image: 'img/ipad-pro-m4.jpg', alt: 'iPad Pro на M4' },
  { title: 'MacBook Air на M3', text: 'Тихий и лёгкий Mac для работы: кому хватит Air, а кому нужен Pro?', image: 'img/macbook-air-m3.jpg', alt: 'MacBook Air на M3' }
];
let featureIndex = 0;
const featureImage = document.querySelector('.feature__image img');
const featureTitle = document.querySelector('.feature__copy h2');
const featureText = document.querySelector('.feature__copy > p:not(.eyebrow)');
const featureCount = document.querySelector('.feature-count');
function showFeature(next) {
  if (!featureImage || !featureTitle || !featureText) return;
  featureIndex = (next + featureSlides.length) % featureSlides.length;
  const item = featureSlides[featureIndex];
  featureImage.src = item.image; featureImage.alt = item.alt;
  featureTitle.textContent = item.title; featureText.textContent = item.text;
  if (featureCount) featureCount.textContent = `0${featureIndex + 1} / 03`;
}
document.querySelector('[data-feature-prev]')?.addEventListener('click', () => showFeature(featureIndex - 1));
document.querySelector('[data-feature-next]')?.addEventListener('click', () => showFeature(featureIndex + 1));
const form = document.querySelector('.contact-form');
if (form) form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const status = form.querySelector('.form-status');
  if (status) status.textContent = 'Спасибо! Ваше сообщение подготовлено в демо-форме.';
  form.reset();
});
