/* =========================================================
   Hannbie Travellers Inn — Client-Side Script (No Backend)
   Edit room names, capacities, descriptions, or prices below.
   ========================================================= */

const INN_INFO = {
  name: 'Hannbie Travellers Inn',
  phone: '09624142251',
  email: 'hannbietravelersinn@gmail.com',
  address: 'Brgy. San Isidro, Mahaplag, Leyte, Philippines'
};

const ROOMS = [
  {
    id: 1,
    number: '1',
    type: 'Standard',
    capacity: 2,
    prices: { h4: 500, h6: 700, overnight: 900, h24: 1300 },
    description: 'Cozy standard room with air conditioning, private bathroom, and free WiFi. Perfect for quick stays.',
    image: 'images/room.jpg'
  },
  {
    id: 2,
    number: '2',
    type: 'Standard',
    capacity: 2,
    prices: { h4: 500, h6: 700, overnight: 900, h24: 1300 },
    description: 'Comfortable standard room with modern amenities and a relaxing atmosphere.',
    image: 'images/room.jpg'
  },
  {
    id: 3,
    number: '3',
    type: 'Standard',
    capacity: 2,
    prices: { h4: 500, h6: 700, overnight: 900, h24: 1300 },
    description: 'Standard room with all basic amenities for a comfortable, affordable stay.',
    image: 'images/room.jpg'
  },
  {
    id: 4,
    number: '4',
    type: 'Deluxe',
    capacity: 4,
    prices: { h4: 600, h6: 800, overnight: 1100, h24: 1500 },
    description: 'Spacious deluxe room with king bed, minibar, and a stunning view. Ideal for couples or small groups.',
    image: 'images/room.jpg'
  },
  {
    id: 5,
    number: '5',
    type: 'Deluxe',
    capacity: 4,
    prices: { h4: 600, h6: 800, overnight: 1100, h24: 1500 },
    description: 'Deluxe room with premium amenities, extra space, and a warm, relaxing ambiance.',
    image: 'images/room.jpg'
  },
  {
    id: 6,
    number: '6',
    type: 'Deluxe',
    capacity: 4,
    prices: { h4: 600, h6: 800, overnight: 1100, h24: 1500 },
    description: 'Luxurious deluxe room with modern furnishings and everything you need for a great stay.',
    image: 'images/room.jpg'
  },
  {
    id: 7,
    number: '7',
    type: 'Family Suite',
    capacity: 6,
    prices: { h4: 800, h6: 1000, overnight: 1400, h24: 1800 },
    description: 'Large family suite with extra beds, living area, and kitchenette. Perfect for families.',
    image: 'images/room.jpg'
  },
  {
    id: 8,
    number: '8',
    type: 'Family Suite',
    capacity: 6,
    prices: { h4: 800, h6: 1000, overnight: 1400, h24: 1800 },
    description: 'Spacious family suite with all the comforts of home — great for groups and families.',
    image: 'images/room.jpg'
  }
];

function peso(amount) {
  return '₱' + Number(amount).toLocaleString('en-PH');
}

function badgeClass(type) {
  if (type === 'Deluxe') return 'type-badge deluxe';
  if (type === 'Family Suite') return 'type-badge suite';
  return 'type-badge';
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(label + ' copied!'))
      .catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(label + ' copied!');
  } catch (err) {
    showToast('Could not copy automatically. Please copy manually.');
  }
  document.body.removeChild(ta);
}

function createRoomCard(room, compact) {
  const article = document.createElement('article');
  article.className = 'card room-card';
  const descText = compact && room.description.length > 88
    ? room.description.slice(0, 85).trim() + '...'
    : room.description;

  article.innerHTML = `
    <img src="${room.image}" alt="Room ${room.number} (${room.type})" class="room-card-img" loading="lazy">
    <div class="room-card-body">
      <div class="room-card-top">
        <div>
          <h3 class="room-card-title">Room ${room.number}</h3>
          <div class="room-card-meta">${room.type} &bull; Up to ${room.capacity} guests</div>
        </div>
        <span class="${badgeClass(room.type)}">${room.type}</span>
      </div>
      <p class="room-card-desc">${descText}</p>
      <div class="price-chips" aria-label="Package rates">
        <div class="price-chip"><strong>${peso(room.prices.h4)}</strong><span>4 hrs</span></div>
        <div class="price-chip"><strong>${peso(room.prices.h6)}</strong><span>6 hrs</span></div>
        <div class="price-chip highlight"><strong>${peso(room.prices.overnight)}</strong><span>★ O/N</span></div>
        <div class="price-chip"><strong>${peso(room.prices.h24)}</strong><span>24 hrs</span></div>
      </div>
      <div class="room-card-footer">
        <button type="button" class="btn btn-primary btn-full btn-sm" data-open-room="${room.id}">View Details &amp; Rates</button>
      </div>
    </div>
  `;
  return article;
}

function openRoomModal(roomId) {
  const modal = document.getElementById('room-modal');
  const room = ROOMS.find(r => r.id === Number(roomId));
  if (!modal || !room) return;

  document.getElementById('modal-room-img').src = room.image;
  document.getElementById('modal-room-img').alt = `Room ${room.number} — ${room.type}`;
  document.getElementById('modal-room-type').textContent = room.type;
  document.getElementById('modal-room-title').textContent = `Room ${room.number}`;
  document.getElementById('modal-room-desc').textContent = room.description;
  document.getElementById('modal-room-cap').textContent = room.capacity;

  const rateList = document.getElementById('modal-rate-list');
  const rows = [
    ['4 Hours', room.prices.h4, false],
    ['6 Hours', room.prices.h6, false],
    ['Overnight (~12 hrs)', room.prices.overnight, true],
    ['24 Hours', room.prices.h24, false]
  ];
  rateList.innerHTML = rows.map(([label, price, pop]) => `
    <div class="rate-row">
      <span>${label}${pop ? '<span class="badge-pop">★ Popular</span>' : ''}</span>
      <strong>${peso(price)}</strong>
    </div>
  `).join('');

  const inquireLink = document.getElementById('modal-inquire-link');
  inquireLink.href = `contact.html?room=${encodeURIComponent('Room ' + room.number + ' (' + room.type + ')')}#inquiry-form`;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close').focus();
}

function closeRoomModal() {
  const modal = document.getElementById('room-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function initNavAndYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
}

function initFeaturedRooms() {
  const container = document.getElementById('featured-rooms');
  if (!container) return;
  // Show one representative room from each room category
  const picks = [1, 4, 7].map(id => ROOMS.find(r => r.id === id)).filter(Boolean);
  picks.forEach(room => container.appendChild(createRoomCard(room, true)));
}

function initRoomsPage() {
  const grid = document.getElementById('rooms-grid');
  if (!grid) return;

  const pills = document.querySelectorAll('[data-filter-type]');
  const capSelect = document.getElementById('filter-capacity');
  const countEl = document.getElementById('rooms-count');
  const params = new URLSearchParams(window.location.search);
  let activeType = params.get('type') || 'All';

  function render() {
    const minCap = Number(capSelect ? capSelect.value : 0);
    const filtered = ROOMS.filter(r => {
      const matchType = activeType === 'All' || r.type === activeType;
      const matchCap = r.capacity >= minCap;
      return matchType && matchCap;
    });

    grid.innerHTML = '';
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${ROOMS.length} rooms`;
    }
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;"><p>No rooms match your selected filter.</p><button type="button" class="btn btn-outline btn-sm" id="reset-filters">Show All Rooms</button></div>';
      const resetBtn = document.getElementById('reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeType = 'All';
          if (capSelect) capSelect.value = '0';
          syncPills();
          render();
        });
      }
      return;
    }
    filtered.forEach(room => grid.appendChild(createRoomCard(room, false)));
  }

  function syncPills() {
    pills.forEach(btn => {
      const isActive = btn.dataset.filterType === activeType;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  pills.forEach(btn => {
    btn.addEventListener('click', () => {
      activeType = btn.dataset.filterType;
      syncPills();
      render();
    });
  });

  if (capSelect) capSelect.addEventListener('change', render);

  syncPills();
  render();

  const roomParam = params.get('room');
  if (roomParam) openRoomModal(roomParam);
}

function initModalEvents() {
  document.addEventListener('click', e => {
    const openBtn = e.target.closest('[data-open-room]');
    if (openBtn) {
      openRoomModal(openBtn.dataset.openRoom);
      return;
    }
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || 'Info');
      return;
    }
  });

  const modal = document.getElementById('room-modal');
  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeRoomModal);
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeRoomModal();
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lbClose = document.getElementById('lightbox-close');
  if (lbClose && lightbox) {
    lbClose.addEventListener('click', () => {
      lightbox.hidden = true;
      document.body.style.overflow = '';
    });
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) {
        lightbox.hidden = true;
        document.body.style.overflow = '';
      }
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeRoomModal();
      if (lightbox && !lightbox.hidden) {
        lightbox.hidden = true;
        document.body.style.overflow = '';
      }
    }
  });
}

function initGalleryLightbox() {
  const lightbox = document.getElementById('lightbox');
  const items = document.querySelectorAll('[data-lightbox-src]');
  if (!lightbox || !items.length) return;

  const imgEl = document.getElementById('lightbox-img');
  const capEl = document.getElementById('lightbox-caption');

  items.forEach(btn => {
    btn.addEventListener('click', () => {
      imgEl.src = btn.dataset.lightboxSrc;
      imgEl.alt = btn.dataset.lightboxCaption || 'Photo';
      capEl.textContent = btn.dataset.lightboxCaption || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
}

function initInquiryComposer() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  const roomSelect = document.getElementById('inq-room');
  const params = new URLSearchParams(window.location.search);
  const preRoom = params.get('room');
  if (preRoom && roomSelect) {
    const matchOpt = Array.from(roomSelect.options).find(o => preRoom.includes(o.value) && o.value !== '');
    if (matchOpt) roomSelect.value = matchOpt.value;
    const msgField = document.getElementById('inq-message');
    if (msgField && !msgField.value) {
      msgField.value = `Hello! I would like to inquire about availability and details for ${preRoom}.`;
    }
  }

  function buildMessage() {
    const name = document.getElementById('inq-name').value.trim();
    const contact = document.getElementById('inq-contact').value.trim();
    const room = document.getElementById('inq-room').value || 'Any available room';
    const pkg = document.getElementById('inq-package').value || 'Not decided yet';
    const date = document.getElementById('inq-date').value;
    const msg = document.getElementById('inq-message').value.trim();

    const subject = `Room Inquiry — ${room} (${name || 'Guest'})`;
    const lines = [
      `Hello ${INN_INFO.name},`,
      '',
      'I would like to ask about room availability:',
      `- Name: ${name || '(not provided)'}`,
      `- Contact: ${contact || '(not provided)'}`,
      `- Room Preference: ${room}`,
      `- Stay Package: ${pkg}`,
      date ? `- Preferred Date: ${date}` : null,
      '',
      msg ? `Message:\n${msg}` : 'Please let me know your availability. Thank you!'
    ].filter(line => line !== null);

    return { subject, body: lines.join('\n') };
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const { subject, body } = buildMessage();
    const mailto = `mailto:${INN_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast('Opening your email app...');
  });

  const copyBtn = document.getElementById('copy-inquiry');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const { body } = buildMessage();
      copyText(body, 'Inquiry message');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavAndYear();
  initFeaturedRooms();
  initRoomsPage();
  initModalEvents();
  initGalleryLightbox();
  initInquiryComposer();
});
