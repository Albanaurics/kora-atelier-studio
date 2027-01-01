/* =========================================================
   Kora Atelier — Interactive Portfolio & Inquiry Behavior
   ========================================================= */

const CASE_STUDIES = {
  malabar: {
    meta: 'Residential · Completed 2026',
    title: 'Malabar Hill Penthouse',
    summary:
      'A double-height sea-facing residence distilled to board-formed concrete, honed Roman travertine, and smoked teak. Natural cross-ventilation and floor-to-ceiling steel glazing frame the Arabian Sea horizon from dawn to dusk.',
    location: 'Mumbai, Maharashtra',
    area: '6,400 sq ft',
    year: '2026',
    materials: 'Travertine, Concrete, Teak',
    image: 'assets/hero-architecture.svg',
    alt: 'Malabar Hill Penthouse double-height travertine living room',
  },
  assagao: {
    meta: 'Hospitality · Completed 2025',
    title: 'Casa Verda Retreat',
    summary:
      'An intimate eight-suite coastal sanctuary tucked within Assagao’s banyan canopy. Thick limewashed plaster arches, shaded verandas, and basalt reflecting pools invite slow light and cooling breezes year-round.',
    location: 'Assagao, North Goa',
    area: '11,200 sq ft',
    year: '2025',
    materials: 'Lime Plaster, Basalt, Laterite',
    image: 'assets/courtyard-villa.svg',
    alt: 'Casa Verda courtyard villa with limewash arches and reflecting pool',
  },
  bengaluru: {
    meta: 'Residential · Completed 2025',
    title: 'The Monolith Residence',
    summary:
      'Designed around a sculptural dark marble kitchen island, this family home balances brutalist geometry with tactile warmth through fluted smoked oak cabinetry, aged brass accents, and hand-troweled walls.',
    location: 'Sadashivanagar, Bengaluru',
    area: '4,800 sq ft',
    year: '2025',
    materials: 'Dark Marble, Smoked Oak, Brass',
    image: 'assets/monolith-kitchen.svg',
    alt: 'Minimalist dark marble island kitchen with smoked oak cabinetry',
  },
  bandra: {
    meta: 'Commercial · Completed 2024',
    title: 'Sora Gallery & Salon',
    summary:
      'A contemplative art gallery and private salon in the heart of Bandra West. Deep arched thresholds create a quiet acoustic transition from the bustling street into serene exhibition rooms.',
    location: 'Bandra West, Mumbai',
    area: '2,950 sq ft',
    year: '2024',
    materials: 'Honed Basalt, Limewash, Bronze',
    image: 'assets/courtyard-villa.svg',
    alt: 'Sora Gallery architectural arched space',
  },
};

/* --- Mobile / Tablet Drawer --- */
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const mobileNav = document.getElementById('mobileNav');
const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

function openMobileMenu() {
  mobileNav.hidden = false;
  mobileNavBackdrop.hidden = false;
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
}

function closeMobileMenu() {
  mobileNav.hidden = true;
  mobileNavBackdrop.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
}

menuToggle?.addEventListener('click', openMobileMenu);
menuClose?.addEventListener('click', closeMobileMenu);
mobileNavBackdrop?.addEventListener('click', closeMobileMenu);
mobileNav?.querySelectorAll('a, button[data-open-inquiry]').forEach((el) => {
  el.addEventListener('click', closeMobileMenu);
});

/* --- Portfolio Category Filter --- */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
});

/* --- Case Study Modal --- */
const projectModal = document.getElementById('projectModal');
const closeProjectModalBtn = document.getElementById('closeProjectModal');
const csInquireBtn = document.getElementById('csInquireBtn');

function openCaseStudy(key) {
  const data = CASE_STUDIES[key];
  if (!data) return;

  document.getElementById('csImage').src = data.image;
  document.getElementById('csImage').alt = data.alt;
  document.getElementById('csMeta').textContent = data.meta;
  document.getElementById('csTitle').textContent = data.title;
  document.getElementById('csSummary').textContent = data.summary;
  document.getElementById('csLocation').textContent = data.location;
  document.getElementById('csArea').textContent = data.area;
  document.getElementById('csYear').textContent = data.year;
  document.getElementById('csMaterials').textContent = data.materials;

  projectModal.hidden = false;
  document.body.classList.add('no-scroll');
}

function closeCaseStudy() {
  projectModal.hidden = true;
  document.body.classList.remove('no-scroll');
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openCaseStudy(card.dataset.project));
});

closeProjectModalBtn?.addEventListener('click', closeCaseStudy);
projectModal?.addEventListener('click', (e) => {
  if (e.target === projectModal) closeCaseStudy();
});

csInquireBtn?.addEventListener('click', () => {
  closeCaseStudy();
  openInquiry();
});

/* --- Commission Inquiry Modal --- */
const inquiryModal = document.getElementById('inquiryModal');
const closeInquiryBtn = document.getElementById('closeInquiry');
const doneInquiryBtn = document.getElementById('doneInquiryBtn');
const inquiryForm = document.getElementById('inquiryForm');
const inquiryFormView = document.getElementById('inquiryFormView');
const inquirySuccessView = document.getElementById('inquirySuccessView');
const inquirySummary = document.getElementById('inquirySummary');
const inquiryError = document.getElementById('inquiryError');

function openInquiry() {
  inquiryFormView.hidden = false;
  inquirySuccessView.hidden = true;
  inquiryError.hidden = true;
  inquiryModal.hidden = false;
  document.body.classList.add('no-scroll');
  document.getElementById('clientName')?.focus();
}

function closeInquiry() {
  inquiryModal.hidden = true;
  document.body.classList.remove('no-scroll');
}

document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
  btn.addEventListener('click', openInquiry);
});

closeInquiryBtn?.addEventListener('click', closeInquiry);
doneInquiryBtn?.addEventListener('click', closeInquiry);
inquiryModal?.addEventListener('click', (e) => {
  if (e.target === inquiryModal) closeInquiry();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!projectModal.hidden) closeCaseStudy();
    if (!inquiryModal.hidden) closeInquiry();
    if (!mobileNav.hidden) closeMobileMenu();
  }
});

inquiryForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const contact = document.getElementById('clientEmail').value.trim();
  const type = document.getElementById('projectType').value;
  const budget = document.getElementById('projectBudget').value;

  if (!name || !contact) {
    inquiryError.textContent = 'Please provide your name and an email or phone number.';
    inquiryError.hidden = false;
    return;
  }

  inquiryError.hidden = true;
  inquirySummary.textContent = `Thank you, ${name}. We’ve noted your ${type} brief (${budget}). In a live studio site, a principal architect would follow up at ${contact} within two business days.`;
  inquiryFormView.hidden = true;
  inquirySuccessView.hidden = false;
  inquiryForm.reset();
});

/* --- Scroll Reveal --- */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}

/* --- Footer Year --- */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
