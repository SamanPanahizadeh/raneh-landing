// Hero 5-photo album slideshow (3 seconds per slide)
const heroSlides = document.querySelectorAll('#heroSlides .hero-slide');
const heroDots = document.querySelectorAll('#heroDots .hero-dot');
if (heroSlides.length > 1) {
  let currentSlide = 0;
  const goToSlide = (idx) => {
    heroSlides[currentSlide].classList.remove('is-active');
    heroDots[currentSlide]?.classList.remove('is-active');
    currentSlide = (idx + heroSlides.length) % heroSlides.length;
    heroSlides[currentSlide].classList.add('is-active');
    heroDots[currentSlide]?.classList.add('is-active');
  };
  let heroTimer = setInterval(() => goToSlide(currentSlide + 1), 3000);
  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      clearInterval(heroTimer);
      goToSlide(Number(dot.dataset.slide));
      heroTimer = setInterval(() => goToSlide(currentSlide + 1), 3000);
    });
  });
}

// Sticky header scroll transition
const siteHeader = document.getElementById('siteHeader');
const onScroll = () => {
  if (window.scrollY > 40) {
    siteHeader.classList.add('is-scrolled');
  } else {
    siteHeader.classList.remove('is-scrolled');
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile drawer toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  mobileNav.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Why Raneh? Accordion
document.querySelectorAll('#whyAccordion .accordion-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.accordion-item');
    const panel = item.querySelector('.accordion-panel');
    const isOpen = item.classList.contains('is-open');

    document.querySelectorAll('#whyAccordion .accordion-item').forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      other.querySelector('.accordion-panel').hidden = true;
    });

    if (!isOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    }
  });
});

// Departments horizontal carousel
const deptTrack = document.getElementById('deptTrack');
const deptPrev = document.getElementById('deptPrev');
const deptNext = document.getElementById('deptNext');

if (deptTrack && deptPrev && deptNext) {
  const scrollStep = () => Math.max(300, deptTrack.clientWidth * 0.65);
  // In RTL, next scrolls visually left (negative) and prev scrolls visually right (positive)
  deptNext.addEventListener('click', () => {
    deptTrack.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
  });
  deptPrev.addEventListener('click', () => {
    deptTrack.scrollBy({ left: scrollStep(), behavior: 'smooth' });
  });
}

// Floating chat close
const chatClose = document.getElementById('chatClose');
const floatingChat = document.getElementById('floatingChat');
if (chatClose && floatingChat) {
  chatClose.addEventListener('click', () => {
    floatingChat.style.display = 'none';
  });
}

// Modals (Triage + IGA info)
const triageModal = document.getElementById('triageModal');
const modalClose = document.getElementById('modalClose');
const triageForm = document.getElementById('triageForm');
const triageSuccess = document.getElementById('triageSuccess');

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.openModal);
    if (!target) return;
    target.hidden = false;
    document.body.style.overflow = 'hidden';
    if (target === triageModal && triageForm && triageSuccess) {
      triageForm.hidden = false;
      triageSuccess.hidden = true;
    }
  });
});

const closeModalBackdrop = (backdrop) => {
  if (!backdrop) return;
  backdrop.hidden = true;
  document.body.style.overflow = '';
};

document.querySelectorAll('[data-close-modal], #modalClose').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeModalBackdrop(btn.closest('.modal-backdrop'));
  });
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModalBackdrop(backdrop);
  });
});

if (triageForm) {
  triageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    triageForm.hidden = true;
    triageSuccess.hidden = false;
  });
}
