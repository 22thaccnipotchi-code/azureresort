const resorts = [
  {
    name: 'Relax Beach Villas',
    location: 'Maui, Phillippines',
    price: '₱1000/night',
    tags: ['Lagoon pool', 'Butler', 'Spa'],
    image: 'resorts-20251210T053743Z-1-001/resorts/henann-garden-grand-and.jpg'
  },
  {
    name: 'Shangri‑La’s Mactan Resort & Spa',
    location: 'Cebu, Phillippines',
    price: '₱1000/night',
    tags: ['Large resort with many rooms', 'private beach cove', 'spa'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Hotels_we_stayed_Shangri_La_Mactan-Hotel_Exterior.jpg'
  },
  {
    name: 'Shangri‑La Boracay Resort & Spa',
    location: 'Cebu, Phillippines',
    price: '₱1500/night',
    tags: ['Luxury', 'resort-style beachfront escape', 'spa'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Boracay.webp'
  },
  {
    name: 'Coral Reef Bungalows',
    location: 'Cavite, Phillippines',
    price: '₱3000/night',
    tags: ['Overwater', 'Snorkel', 'Sunset deck'],
    image: 'resorts-20251210T053743Z-1-001/resorts/10-most-beautiful-beach-resorts-in-the-philippines-3.jpg'
  },
  {
    name: 'Palm Vista Retreat',
    location: 'Cagayan, Phillippines',
    price: '₱3600/night',
    tags: ['Infinity pool', 'Seaside dining', 'Yoga'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Boracay-Top-Resorts-FP.jpg'
  },
  {
    name: 'Azure Cliffs Resort',
    location: 'laun nyon, Phillippines',
    price: '₱5200/night',
    tags: ['Cliff views', 'Private chef', 'Spa cave'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Coron-Resorts-Rev.jpg'
  },
  {
    name: 'Silver Pine Springs',
    location: 'Baler, Phillippines',
    price: '₱2900/night',
    tags: ['Hot springs', 'Fireplace', 'Mountain air'],
    image: 'resorts-20251210T053743Z-1-001/resorts/pearl-farm-beach-resort.jpg'
  },
  {
  name: 'Oceanview Sanctuary',
  location: 'visayas, Phillippines',
  price: '₱3800/night',
  tags: ['Infinity pool', 'Beachfront', 'Spa'],
  image: 'resorts-20251210T053743Z-1-001/resorts/466539359.jpg'
},
{
  name: 'Paradise Cove',
  location: 'matawe,Phillippines',
  price: '₱2900/night',
  tags: ['Overwater bungalow', 'Private deck', 'Snorkeling'],
  image: 'resorts-20251210T053743Z-1-001/resorts/exterior.jpg'
},
{
  name: 'Serene Heights',
  location: 'Sta.Ana, Phillippines',
  price: '₱2500/night',
  tags: ['Mountain view', 'Ski-in/ski-out', 'Hot tub'],
  image: 'resorts-20251210T053743Z-1-001/resorts/hq720.jpg'
},
{
  name: 'Tranquil Waters',
  location: 'Bukidnon, Phillippines',
  price: '₱2100/night',
  tags: ['Caldera view', 'Private pool', 'Sunset views'],
  image: 'resorts-20251210T053743Z-1-001/resorts/swimming-pool.jpg'
},
  {
    name: 'Lagoon Bay Escape',
    location: 'Pampanga, Phillippines',
    price: '₱1200/night',
    tags: ['Overwater', 'Glass floors', 'Private deck'],
    image: 'resorts-20251210T053743Z-1-001/resorts/HB4P1_MOVENPICK_BORACAY_AERIAL_2.webp'
  }
  
];

const resortGrid = document.getElementById('resortGrid');
const navLinks = document.querySelectorAll('.nav__link');
const contactForm = document.querySelector('.contact__form');

function renderResorts() {
  if (!resortGrid) return;
  const markup = resorts
    .map(
      (resort, index) => `
        <article class="resort-card reveal" data-resort-index="${index}" style="cursor: pointer;">
          <img src="${resort.image}" alt="${resort.name}" loading="lazy" />
          <div class="resort-card__body">
            <div class="resort-card__top">
              <div>
                <h3>${resort.name}</h3>
                <p>${resort.location}</p>
              </div>
              <span class="price">${resort.price}</span>
            </div>
            <div class="resort-card__tags">
              ${resort.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
            </div>
          </div>
        </article>
      `
    )
    .join('');

  resortGrid.innerHTML = markup;
  
  // Add click handlers to resort cards
  const resortCards = document.querySelectorAll('.resort-card');
  resortCards.forEach((card) => {
    card.addEventListener('click', () => {
      const resortIndex = card.getAttribute('data-resort-index');
      window.location.href = `resort-detail.html?id=${resortIndex}`;
    });
  });
}

function setupReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function setupSmoothScroll() {
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function setupContactForm() {
  if (!contactForm) return;
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const button = contactForm.querySelector('button[type="submit"]');
    if (button) {
      const original = button.textContent;
      button.textContent = 'Request sent ✓';
      setTimeout(() => {
        button.textContent = original;
        contactForm.reset();
      }, 1800);
    }
  });
}

renderResorts();
setupReveal();
setupSmoothScroll();
setupContactForm();

