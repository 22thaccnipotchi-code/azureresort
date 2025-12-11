const resorts = [
  {
    name: 'Relax Beach Villas',
    location: 'Maui, Phillippines',
    price: '₱1000/night',
    tags: ['Lagoon pool', 'Butler', 'Spa'],
    image: 'resorts-20251210T053743Z-1-001/resorts/henann-garden-grand-and.jpg',
    description: 'Experience ultimate relaxation at our beachfront villas with private lagoons, personalized butler service, and world-class spa facilities. Perfect for couples and families seeking a tranquil escape.'
  },
  {
    name: 'Shangri‑La’s Mactan Resort & Spa',
    location: 'Cebu, Phillippines',
    price: '₱1000/night',
    tags: ['Large resort with many rooms', 'private beach cove', 'spa'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Hotels_we_stayed_Shangri_La_Mactan-Hotel_Exterior.jpg',
    description: 'A sprawling resort with a private beach cove, multiple pools, and a renowned spa—ideal for families and groups.'
  },
  {
    name: 'Shangri‑La Boracay Resort & Spa',
    location: 'Cebu, Phillippines',
    price: '₱1500/night',
    tags: ['Luxury', 'resort-style beachfront escape', 'spa'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Boracay.webp',
    description: 'Luxury beachfront escape with signature Shangri‑La hospitality, spacious rooms, and a full-service spa.'
  },
  {
    name: 'Coral Reef Bungalows',
    location: 'Cavite, Phillippines',
    price: '₱3000/night',
    tags: ['Overwater', 'Snorkel', 'Sunset deck'],
    image: 'resorts-20251210T053743Z-1-001/resorts/10-most-beautiful-beach-resorts-in-the-philippines-3.jpg',
    description: 'Stay in stunning overwater bungalows with direct access to vibrant coral reefs. Enjoy snorkeling adventures and breathtaking sunset views from your private deck.'
  },
  {
    name: 'Palm Vista Retreat',
    location: 'Cagayan, Phillippines',
    price: '₱3600/night',
    tags: ['Infinity pool', 'Seaside dining', 'Yoga'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Boracay-Top-Resorts-FP.jpg',
    description: 'A serene retreat featuring an infinity pool overlooking the ocean, seaside dining experiences, and daily yoga sessions. Ideal for wellness enthusiasts.'
  },
  {
    name: 'Azure Cliffs Resort',
    location: 'laun nyon, Phillippines',
    price: '₱5200/night',
    tags: ['Cliff views', 'Private chef', 'Spa cave'],
    image: 'resorts-20251210T053743Z-1-001/resorts/Coron-Resorts-Rev.jpg',
    description: 'Luxury resort perched on dramatic cliffs with panoramic ocean views. Features a private chef, unique spa cave experiences, and exclusive cliffside accommodations.'
  },
  {
    name: 'Silver Pine Springs',
    location: 'Baler, Phillippines',
    price: '₱2900/night',
    tags: ['Hot springs', 'Fireplace', 'Mountain air'],
    image: 'resorts-20251210T053743Z-1-001/resorts/pearl-farm-beach-resort.jpg',
    description: 'Mountain escape with natural hot springs, cozy fireplaces, and fresh mountain air. Perfect for those seeking a peaceful mountain retreat.'
  },
  {
    name: 'Oceanview Sanctuary',
    location: 'visayas, Phillippines',
    price: '₱3800/night',
    tags: ['Infinity pool', 'Beachfront', 'Spa'],
    image: 'resorts-20251210T053743Z-1-001/resorts/466539359.jpg',
    description: 'Beachfront sanctuary with an infinity pool, direct beach access, and full-service spa. Experience the perfect blend of luxury and natural beauty.'
  },
  {
    name: 'Paradise Cove',
    location: 'matawe,Phillippines',
    price: '₱2900/night',
    tags: ['Overwater bungalow', 'Private deck', 'Snorkeling'],
    image: 'resorts-20251210T053743Z-1-001/resorts/exterior.jpg',
    description: 'Tropical paradise featuring overwater bungalows with private decks. Enjoy world-class snorkeling right from your doorstep in crystal-clear waters.'
  },
  {
    name: 'Serene Heights',
    location: 'Sta.Ana, Phillippines',
    price: '₱2500/night',
    tags: ['Mountain view', 'Ski-in/ski-out', 'Hot tub'],
    image: 'resorts-20251210T053743Z-1-001/resorts/hq720.jpg',
    description: 'Mountain resort with stunning views, ski-in/ski-out access, and relaxing hot tubs. Perfect for adventure seekers and nature lovers.'
  },
  {
    name: 'Tranquil Waters',
    location: 'Bukidnon, Phillippines',
    price: '₱2100/night',
    tags: ['Caldera view', 'Private pool', 'Sunset views'],
    image: 'resorts-20251210T053743Z-1-001/resorts/swimming-pool.jpg',
    description: 'Peaceful retreat with caldera views, private pools, and spectacular sunset vistas. A haven for relaxation and contemplation.'
  },
  {
    name: 'Lagoon Bay Escape',
    location: 'Pampanga, Phillippines',
    price: '₱1200/night',
    tags: ['Overwater', 'Glass floors', 'Private deck'],
    image: 'resorts-20251210T053743Z-1-001/resorts/HB4P1_MOVENPICK_BORACAY_AERIAL_2.webp',
    description: 'Unique overwater accommodations with glass floors for underwater viewing. Features private decks and direct lagoon access for an unforgettable experience.'
  }
];

function getResortFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const resortId = urlParams.get('id');
  
  if (resortId === null || resortId === '' || isNaN(resortId)) {
    return null;
  }
  
  const index = parseInt(resortId);
  if (index >= 0 && index < resorts.length) {
    return resorts[index];
  }
  
  return null;
}

function renderResortDetail() {
  const resortDetail = document.getElementById('resortDetail');
  const resort = getResortFromURL();
  
  if (!resort) {
    resortDetail.innerHTML = `
      <div class="resort-detail__error">
        <h2>Resort not found</h2>
        <p>The resort you're looking for doesn't exist.</p>
        <a href="index.html" class="button button--primary">Back to Home</a>
      </div>
    `;
    return;
  }
  
  resortDetail.innerHTML = `
    <div class="resort-detail__container">
      <div class="resort-detail__image-container">
        <img src="${resort.image}" alt="${resort.name}" class="resort-detail__image" />
      </div>
      <div class="resort-detail__content">
        <div class="resort-detail__header">
          <div>
            <h1 class="resort-detail__title">${resort.name}</h1>
            <p class="resort-detail__location">📍 ${resort.location}</p>
          </div>
          <div class="resort-detail__price">${resort.price}</div>
        </div>
        
        <div class="resort-detail__tags">
          ${resort.tags.map((tag) => `<span class="tag tag--large">${tag}</span>`).join('')}
        </div>
        
        <div class="resort-detail__description">
          <h2>About this resort</h2>
          <p>${resort.description || 'Experience luxury and comfort at this beautiful resort. Perfect for your next getaway.'}</p>
        </div>
        
        <div class="resort-detail__amenities">
          <h2>Amenities</h2>
          <ul class="amenities-list">
            ${resort.tags.map((tag) => `<li>✓ ${tag}</li>`).join('')}
            <li>✓ Free WiFi</li>
            <li>✓ Air Conditioning</li>
            <li>✓ Room Service</li>
          </ul>
        </div>
        
        <div class="resort-detail__actions">
          <button class="button button--primary button--large" id="rentButton">Reserve</button>
          <a href="index.html" class="button button--ghost button--large">Back</a>
        </div>
      </div>
    </div>
  `;
  
  // Add event listener for rent button
  const rentButton = document.getElementById('rentButton');
  if (rentButton) {
    rentButton.addEventListener('click', () => {
      openReserveModal(resort);
    });
  }
  
  // Trigger reveal animation
  setTimeout(() => {
    resortDetail.classList.add('is-visible');
  }, 100);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
  cacheModalElements();
  renderResortDetail();
  setupReveal();
  setupModalEvents();
});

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

// Modal handling
let reserveModal;
let modalResortName;
let modalResortLocation;
let modalResortPrice;
let reserveForm;

function cacheModalElements() {
  reserveModal = document.getElementById('reserveModal');
  modalResortName = document.getElementById('modalResortName');
  modalResortLocation = document.getElementById('modalResortLocation');
  modalResortPrice = document.getElementById('modalResortPrice');
  reserveForm = document.getElementById('reserveForm');
}

function openReserveModal(resort) {
  if (!reserveModal) return;
  if (modalResortName) modalResortName.textContent = resort.name;
  if (modalResortLocation) modalResortLocation.textContent = resort.location;
  if (modalResortPrice) modalResortPrice.textContent = resort.price;
  reserveModal.classList.add('modal--open');
  document.body.style.overflow = 'hidden';
}

function closeReserveModal() {
  if (!reserveModal) return;
  reserveModal.classList.remove('modal--open');
  document.body.style.overflow = '';
  if (reserveForm) {
    reserveForm.reset();
    const submitBtn = reserveForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = 'Request quote';
      submitBtn.disabled = false;
    }
  }
}

function setupModalEvents() {
  if (!reserveModal) return;

  const closeEls = document.querySelectorAll('[data-close-modal]');
  closeEls.forEach((el) => el.addEventListener('click', closeReserveModal));

  if (reserveForm) {
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = reserveForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'Request sent ✓';
        submitBtn.disabled = true;
      }
      setTimeout(() => {
        closeReserveModal();
      }, 1200);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reserveModal.classList.contains('modal--open')) {
      closeReserveModal();
    }
  });
}

