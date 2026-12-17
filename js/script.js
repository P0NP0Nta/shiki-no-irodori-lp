const burger = document.querySelector('.burger');
const nav = document.querySelector('#nav');

burger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  burger.classList.toggle('flat', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
  burger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.classList.remove('flat');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// 画像クリックでズームアップ表示（左右ボタン・キー・スワイプで前後へ）
const galleryImages = [...document.querySelectorAll('.concept_grid img, .dish img, .season_grid img, .photo_menu_grid img, .gozen_cards img, .course_cards img')];
const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightboxImg');
const lightboxCaption = document.querySelector('#lightboxCaption');
let currentIndex = 0;

function showImage(index) {
  currentIndex = (index + galleryImages.length) % galleryImages.length;
  const img = galleryImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = img.alt;
}
function openLightbox(index) {
  showImage(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
galleryImages.forEach((img, index) => {
  img.addEventListener('click', () => openLightbox(index));
});
if (lightbox) {
document.querySelector('#lightboxClose').addEventListener('click', closeLightbox);
document.querySelector('#lightboxPrev').addEventListener('click', () => showImage(currentIndex - 1));
document.querySelector('#lightboxNext').addEventListener('click', () => showImage(currentIndex + 1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
});
let touchStartX = null;
lightbox.addEventListener('touchstart', (event) => { touchStartX = event.touches[0].clientX; });
lightbox.addEventListener('touchend', (event) => {
  if (touchStartX === null) return;
  const diff = event.changedTouches[0].clientX - touchStartX;
  if (diff > 40) showImage(currentIndex - 1);
  if (diff < -40) showImage(currentIndex + 1);
  touchStartX = null;
});
}
