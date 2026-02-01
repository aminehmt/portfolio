// Navigation mobile
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-navigation');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Smooth scroll active link highlighting
const links = document.querySelectorAll('.site-nav a');
const sections = Array.from(links).map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

const onScroll = () => {
  const scrollPos = window.scrollY + 80;
  let activeId = null;
  for (const section of sections) {
    if (section && section.offsetTop <= scrollPos) {
      activeId = '#' + section.id;
    }
  }
  links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === activeId));
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Prevent default submit (demo)
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Merci! Votre message est prêt à être envoyé.');
  });
}

// Gallery Modal (E-commerce captures)
const galleryModal = document.getElementById('gallery-modal');
const galleryImg = document.getElementById('gallery-image');
const galleryCounter = document.getElementById('gallery-counter');
let galleryImages = [];
let galleryIndex = 0;

function openGallery(images, startIndex = 0) {
  galleryImages = images.filter(Boolean);
  galleryIndex = Math.max(0, Math.min(startIndex, galleryImages.length - 1));
  if (!galleryImages.length) return;
  updateGalleryImage();
  galleryModal.classList.add('open');
  galleryModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  galleryModal.classList.remove('open');
  galleryModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function updateGalleryImage() {
  if (!galleryImg) return;
  galleryImg.src = galleryImages[galleryIndex];
  if (galleryCounter) {
    galleryCounter.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
  }
}

function nextImage() {
  galleryIndex = (galleryIndex + 1) % galleryImages.length;
  updateGalleryImage();
}

function prevImage() {
  galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
  updateGalleryImage();
}

document.querySelectorAll('.open-gallery').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const list = (btn.getAttribute('data-images') || '').split(',').map((s) => s.trim());
    openGallery(list, 0);
  });
});

document.querySelectorAll('[data-dismiss="gallery"]').forEach((btn) => {
  btn.addEventListener('click', closeGallery);
});

const prevBtn = document.querySelector('[data-gallery-prev]');
const nextBtn = document.querySelector('[data-gallery-next]');
if (prevBtn) prevBtn.addEventListener('click', prevImage);
if (nextBtn) nextBtn.addEventListener('click', nextImage);

window.addEventListener('keydown', (e) => {
  if (!galleryModal.classList.contains('open')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
});


