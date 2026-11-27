/* ══════════════════════════════════════════════════════
   داده‌ها (JSON داخلی)
══════════════════════════════════════════════════════ */
const DATA = {
  categories: [
    { id:'wood',    name:'قاب چوبی',    icon:'🪵', count:24 },
    { id:'metal',   name:'قاب فلزی',    icon:'🪙', count:18 },
    { id:'wall',    name:'قاب دیواری',  icon:'🖼️', count:32 },
    { id:'album',   name:'آلبوم عکس',   icon:'📔', count:15 }
  ],
  products: [
    { id:1,  name:'قاب چوب گردو دست‌ساز',   cat:'wood',  catName:'قاب چوبی',   price:480000, rating:4.8, badge:'پرفروش',  colors:['#8f7a5c','#b8935a'] },
    { id:2,  name:'قاب فلزی مینیمال طلایی',   cat:'metal', catName:'قاب فلزی',   price:650000, rating:4.6, badge:null,       colors:['#c9a86a','#e6d8c2'] },
    { id:3,  name:'قاب دیواری سه‌تایی',       cat:'wall',  catName:'قاب دیواری', price:890000, rating:4.9, badge:'جدید',    colors:['#b59f7e','#8f7a5c'] },
    { id:4,  name:'آلبوم چرم دست‌دوز نوستالژی',cat:'album', catName:'آلبوم عکس',  price:1250000,rating:5.0, badge:'تخفیف',   colors:['#5c4732','#8a6f4d'] },
    { id:5,  name:'قاب چوب بلوط طبیعی',       cat:'wood',  catName:'قاب چوبی',   price:390000, rating:4.5, badge:null,       colors:['#a8906d','#c2ab88'] },
    { id:6,  name:'قاب فلزی برنزی کلاسیک',    cat:'metal', catName:'قاب فلزی',   price:720000, rating:4.7, badge:null,       colors:['#9a7944','#cbb79b'] },
    { id:7,  name:'قاب دیواری بزرگ پانوراما', cat:'wall',  catName:'قاب دیواری', price:1450000,rating:4.8, badge:'پرفروش',  colors:['#7d694d','#b9a583'] },
    { id:8,  name:'آلبوم عکس پارچه‌ای مینیمال',cat:'album', catName:'آلبوم عکس',  price:780000, rating:4.4, badge:null,       colors:['#cdb99e','#d8c7ad'] },
    { id:9,  name:'قاب چوب راش روشن',         cat:'wood',  catName:'قاب چوبی',   price:420000, rating:4.6, badge:null,       colors:['#d8c7ad','#c2ab88'] },
    { id:10, name:'قاب فلزی مشکی مات',        cat:'metal', catName:'قاب فلزی',   price:560000, rating:4.3, badge:null,       colors:['#3a3128','#6b6358'] },
    { id:11, name:'قاب دیواری شش‌خانه',       cat:'wall',  catName:'قاب دیواری', price:1120000,rating:4.7, badge:'جدید',    colors:['#9c8461','#cbb79b'] },
    { id:12, name:'آلبوم چرم جیبی',           cat:'album', catName:'آلبوم عکس',  price:520000, rating:4.5, badge:null,       colors:['#6f5c42','#a8906d'] }
  ],
  testimonials: [
    { name:'سارا محمدی', role:'خریدار قاب چوبی', text:'کیفیت چوب و دقت ساخت فوق‌العاده بود. دقیقاً همون چیزی که می‌خواستم برای هدیه.', stars:5, color:'#b8935a', initial:'س' },
    { name:'رضا کریمی', role:'خریدار آلبوم چرمی', text:'آلبوم دست‌دوز واقعاً باکیفیت بود. بوی چرم طبیعی و دوخت تمیز. حتماً دوباره خرید می‌کنم.', stars:5, color:'#8f7a5c', initial:'ر' },
    { name:'مریم احمدی', role:'خریدار قاب دیواری', text:'بسته‌بندی خیلی محکم بود و سالم رسید. رنگ قاب دقیقاً مثل عکس سایت بود.', stars:4, color:'#9a7944', initial:'م' }
  ],
  faqs: [
    { q:'آیا امکان سفارشی‌سازی ابعاد قاب وجود دارد؟', a:'بله، تمام قاب‌ها در ابعاد دلخواه شما ساخته می‌شوند. کافی است در هنگام خرید اندازه موردنظر را در بخش توضیحات ذکر کنید. زمان ساخت سفارشی بین ۵ تا ۱۰ روز کاری است.' },
    { q:'چاپ عکس روی قاب چگونه انجام می‌شود؟', a:'شما می‌توانید فایل عکس خود را پس از ثبت سفارش از طریق پنل کاربری آپلود کنید. چاپ با کیفیت آرشیوی و جوهرهای مقاوم به UV انجام می‌شود.' },
    { q:'هزینه و زمان ارسال چقدر است؟', a:'ارسال به تهران ۲۴ ساعته و به سایر شهرها ۲ تا ۴ روز کاری است. برای سفارش‌های بالای ۲ میلیون تومان ارسال رایگان است.' },
    { q:'آیا امکان بازگشت کالا وجود دارد؟', a:'بله، تا ۷ روز پس از دریافت، در صورت عدم رضایت و سالم بودن بسته‌بندی، امکان مرجوعی کامل وجود دارد.' },
    { q:'شیشه قاب‌ها ضدخش است؟', a:'تمام قاب‌ها با شیشه ضدخش و ضد UV عرضه می‌شوند تا از رنگ عکس شما در برابر آفتاب محافظت شود.' }
  ],
  featured: [
    { name:'قاب چوب گردو — سری لوکس', desc:'تراش دستی با روغن طبیعی', colors:['#8f7a5c','#b8935a'] },
    { name:'آلبوم چرم — سری نوستالژی', desc:'دوخت دستی با چرم طبیعی', colors:['#5c4732','#8a6f4d'] },
    { name:'قاب فلزی — سری مینیمال', desc:'طراحی مدرن با خطوط ساده', colors:['#c9a86a','#e6d8c2'] },
    { name:'قاب دیواری — سری پانوراما', desc:'مناسب عکس‌های پانوراما', colors:['#7d694d','#b9a583'] }
  ]
};

/* ══════════════════════════════════════════════════════
   ابزارهای کمکی
══════════════════════════════════════════════════════ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const faDigits = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const fmtPrice = n => faDigits(n.toLocaleString('en-US')) + ' تومان';
const grad = (a, b) => `linear-gradient(145deg, ${a}, ${b})`;

function showToast(msg, type = 'success') {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast show ' + type;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ══════════════════════════════════════════════════════
   وضعیت سبد خرید
══════════════════════════════════════════════════════ */
let cart = JSON.parse(localStorage.getItem('ghab_cart') || '[]');

function saveCart() { localStorage.setItem('ghab_cart', JSON.stringify(cart)); }

function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

function updateBadge() {
  $('#cartBadge').textContent = faDigits(cartCount());
}

function addToCart(id, qty = 1) {
  const p = DATA.products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, name: p.name, price: p.price, qty, colors: p.colors });
  saveCart(); updateBadge(); renderCart();
  showToast('«' + p.name + '» به سبد اضافه شد');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateBadge(); renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) return removeFromCart(id);
  saveCart(); updateBadge(); renderCart();
}

/* ══════════════════════════════════════════════════════
   رندر سبد خرید
══════════════════════════════════════════════════════ */
function renderCart() {
  const box = $('#cartItems');
  if (!cart.length) {
    box.innerHTML = `<div class="cart-empty"><div>🛍️</div><p>سبد خرید شما خالی است</p></div>`;
    $('#cartTotal').textContent = '۰ تومان';
    return;
  }
  box.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="cart-item__img" style="background:${grad(i.colors[0], i.colors[1])}"></div>
      <div class="cart-item__info">
        <h4>${i.name}</h4>
        <div class="price">${fmtPrice(i.price)}</div>
        <div class="cart-item__qty">
          <button data-minus="${i.id}">−</button>
          <span>${faDigits(i.qty)}</span>
          <button data-plus="${i.id}">+</button>
        </div>
      </div>
      <button class="cart-item__remove" data-remove="${i.id}">حذف</button>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  $('#cartTotal').textContent = fmtPrice(total);

  box.querySelectorAll('[data-plus]').forEach(b => b.onclick = () => changeQty(+b.dataset.plus, 1));
  box.querySelectorAll('[data-minus]').forEach(b => b.onclick = () => changeQty(+b.dataset.minus, -1));
  box.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => removeFromCart(+b.dataset.remove));
}

/* ══════════════════════════════════════════════════════
   دسته‌بندی
══════════════════════════════════════════════════════ */
function renderCategories() {
  $('#catGrid').innerHTML = DATA.categories.map(c => `
    <div class="cat-card" data-cat="${c.id}">
      <div class="cat-card__icon">${c.icon}</div>
      <h4>${c.name}</h4>
      <span>${faDigits(c.count)} محصول</span>
    </div>
  `).join('');
  $$('#catGrid .cat-card').forEach(card => {
    card.onclick = () => {
      activeCat = card.dataset.cat;
      renderChips(); renderProducts();
      $('#products').scrollIntoView({ behavior:'smooth' });
    };
  });
}

/* ══════════════════════════════════════════════════════
   فیلتر و محصولات
══════════════════════════════════════════════════════ */
let activeCat = 'all';
let searchTerm = '';
let sortBy = 'featured';

function renderChips() {
  const chips = [{ id:'all', name:'همه' }, ...DATA.categories.map(c => ({ id:c.id, name:c.name }))];
  $('#filterChips').innerHTML = chips.map(c =>
    `<button class="chip ${activeCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`
  ).join('');
  $$('#filterChips .chip').forEach(ch => {
    ch.onclick = () => { activeCat = ch.dataset.cat; renderChips(); renderProducts(); };
  });
}

function getFiltered() {
  let list = DATA.products.slice();
  if (activeCat !== 'all') list = list.filter(p => p.cat === activeCat);
  if (searchTerm) {
    const q = searchTerm.trim();
    list = list.filter(p => p.name.includes(q) || p.catName.includes(q));
  }
  switch (sortBy) {
    case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
    case 'price-desc': list.sort((a,b) => b.price - a.price); break;
    case 'rating':     list.sort((a,b) => b.rating - a.rating); break;
  }
  return list;
}

function productCardHTML(p) {
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__media">
        <div class="product-card__img" style="background:${grad(p.colors[0], p.colors[1])}"></div>
        ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ''}
        <button class="product-card__fav" aria-label="علاقه‌مندی">♡</button>
      </div>
      <div class="product-card__body">
        <div class="product-card__cat">${p.catName}</div>
        <h3 class="product-card__title">${p.name}</h3>
        <div class="product-card__rate">⭐ <b>${faDigits(p.rating)}</b> از ۵</div>
        <div class="product-card__foot">
          <div class="product-card__price">${fmtPrice(p.price)}</div>
          <button class="product-card__add" data-add="${p.id}" aria-label="افزودن">+</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const list = getFiltered();
  const grid = $('#productGrid');
  $('#resultCount').textContent = faDigits(list.length) + ' محصول';
  $('#emptyState').hidden = list.length > 0;
  grid.innerHTML = list.map(productCardHTML).join('');

  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('[data-add]') || e.target.closest('.product-card__fav')) return;
      openModal(+card.dataset.id);
    });
  });
  grid.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(+btn.dataset.add);
    });
  });
  grid.querySelectorAll('.product-card__fav').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.textContent = btn.textContent === '♡' ? '♥' : '♡';
      btn.style.color = btn.textContent === '♥' ? '#b8935a' : '';
    });
  });
}

/* ══════════════════════════════════════════════════════
   مودال محصول
══════════════════════════════════════════════════════ */
function openModal(id) {
  const p = DATA.products.find(x => x.id === id);
  if (!p) return;
  const sizes = ['۱۰×۱۵', '۱۳×۱۸', '۲۰×۲۵', '۳۰×۴۰'];
  $('#modalContent').innerHTML = `
    <div class="modal-product">
      <div class="modal-product__media" style="background:${grad(p.colors[0], p.colors[1])}"></div>
      <div class="modal-product__info">
        <div class="modal-product__cat">${p.catName}</div>
        <h2 class="modal-product__title">${p.name}</h2>
        <div class="modal-product__rate">⭐ <b>${faDigits(p.rating)}</b> از ۵ — ${faDigits(48)} نظر</div>
        <p class="modal-product__desc">این محصول با متریال درجه‌یک و ساخت دست ساخته شده است. شیشه ضدخش و ضد UV دارد و برای هدیه و دکوراسیون مناسب است.</p>
        <div class="modal-product__sizes">
          ${sizes.map((s, i) => `<button class="size-opt ${i === 1 ? 'active' : ''}">${s} سانتی‌متر</button>`).join('')}
        </div>
        <div class="modal-product__price-row">
          <div class="modal-product__price">${fmtPrice(p.price)} <small>تومان</small></div>
          <button class="btn btn--primary" data-modal-add="${p.id}">افزودن به سبد</button>
        </div>
      </div>
    </div>
  `;
  $$('.size-opt').forEach(b => b.onclick = () => {
    $$('.size-opt').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
  });
  $('#modalContent').querySelector('[data-modal-add]').onclick = () => {
    addToCart(p.id);
    closeModal();
  };
  $('#modal').classList.add('open');
  $('#modal').setAttribute('aria-hidden', 'false');
}

function closeModal() {
  $('#modal').classList.remove('open');
  $('#modal').setAttribute('aria-hidden', 'true');
}

/* ══════════════════════════════════════════════════════
   اسلایدر منتخب
══════════════════════════════════════════════════════ */
let slideIndex = 0;

function renderFeatured() {
  $('#featuredTrack').innerHTML = DATA.featured.map(f => `
    <div class="featured-slide">
      <div class="featured-slide__img" style="background:${grad(f.colors[0], f.colors[1])}"></div>
      <div class="featured-slide__body">
        <h4>${f.name}</h4>
        <p>${f.desc}</p>
      </div>
    </div>
  `).join('');
  updateSlide();
}

function slidesPerView() {
  const w = window.innerWidth;
  if (w <= 720) return 1;
  if (w <= 1024) return 2;
  return 3;
}

function updateSlide() {
  const track = $('#featuredTrack');
  const slide = track.querySelector('.featured-slide');
  if (!slide) return;
  const gap = 20;
  const slideW = slide.offsetWidth + gap;
  const maxIndex = Math.max(0, DATA.featured.length - slidesPerView());
  slideIndex = Math.min(Math.max(slideIndex, 0), maxIndex);
  track.style.transform = `translateX(${slideIndex * slideW}px)`;
}

/* ══════════════════════════════════════════════════════
   نظرات و سوالات
══════════════════════════════════════════════════════ */
function renderTestimonials() {
  $('#testiGrid').innerHTML = DATA.testimonials.map(t => `
    <div class="testi-card">
      <div class="testi-card__stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
      <p class="testi-card__text">«${t.text}»</p>
      <div class="testi-card__user">
        <div class="testi-card__avatar" style="background:${t.color}">${t.initial}</div>
        <div><strong>${t.name}</strong><span>${t.role}</span></div>
      </div>
    </div>
  `).join('');
}

function renderFAQ() {
  $('#accordion').innerHTML = DATA.faqs.map((f, i) => `
    <div class="acc-item" data-acc="${i}">
      <button class="acc-btn">
        <span>${f.q}</span>
        <span class="acc-btn__icon">+</span>
      </button>
      <div class="acc-panel"><div class="acc-panel__inner">${f.a}</div></div>
    </div>
  `).join('');

  $$('.acc-item').forEach(item => {
    const btn = item.querySelector('.acc-btn');
    const panel = item.querySelector('.acc-panel');
    btn.onclick = () => {
      const isOpen = item.classList.contains('open');
      $$('.acc-item').forEach(x => {
        x.classList.remove('open');
        x.querySelector('.acc-panel').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    };
  });
}

/* ══════════════════════════════════════════════════════
   شمارش معکوس
══════════════════════════════════════════════════════ */
function startCountdown() {
  const end = new Date().setHours(23, 59, 59, 999);
  function tick() {
    let diff = end - Date.now();
    if (diff < 0) diff = 0;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    $('#cd-h').textContent = faDigits(String(h).padStart(2, '0'));
    $('#cd-m').textContent = faDigits(String(m).padStart(2, '0'));
    $('#cd-s').textContent = faDigits(String(s).padStart(2, '0'));
  }
  tick();
  setInterval(tick, 1000);
}

/* ══════════════════════════════════════════════════════
   رویدادها و راه‌اندازی
══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderChips();
  renderProducts();
  renderFeatured();
  renderTestimonials();
  renderFAQ();
  renderCart();
  updateBadge();
  startCountdown();

  /* جستجو */
  $('#searchInput').addEventListener('input', e => {
    searchTerm = e.target.value;
    renderProducts();
  });

  /* مرتب‌سازی */
  $('#sortSelect').addEventListener('change', e => {
    sortBy = e.target.value;
    renderProducts();
  });

  /* سبد خرید */
  $('#cartBtn').onclick = () => {
    $('#cartDrawer').classList.add('open');
    $('#overlay').classList.add('show');
  };
  const closeCart = () => {
    $('#cartDrawer').classList.remove('open');
    $('#overlay').classList.remove('show');
  };
  $('#closeCart').onclick = closeCart;
  $('#overlay').onclick = closeCart;

  $('#checkoutBtn').onclick = () => {
    if (!cart.length) return showToast('سبد خرید خالی است', 'info');
    showToast('سفارش شما ثبت شد (نمایشی)');
    cart = [];
    saveCart(); updateBadge(); renderCart();
    closeCart();
  };

  /* مودال */
  $$('[data-close-modal]').forEach(el => el.onclick = closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  /* منوی موبایل */
  $('#burger').onclick = () => $('#nav').classList.toggle('open');
  $$('.nav__link').forEach(l => l.onclick = () => $('#nav').classList.remove('open'));

  /* اسلایدر */
  $('#nextSlide').onclick = () => { slideIndex++; updateSlide(); };
  $('#prevSlide').onclick = () => { slideIndex--; updateSlide(); };
  window.addEventListener('resize', updateSlide);

  /* خبرنامه */
  $('#newsletterForm').onsubmit = e => {
    e.preventDefault();
    showToast('عضویت شما ثبت شد. کد تخفیف به ایمیل ارسال می‌شود.', 'success');
    e.target.reset();
  };
});


/* انیمیشن ورود بخش‌ها هنگام اسکرول */
document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = document.querySelectorAll(
    '.section__head, .cat-card, .special__card, .product-card, ' +
    '.featured-slide, .story__media, .story__content, .feature, ' +
    '.gallery__item, .testi-card, .faq__head, .acc-item, .newsletter__inner'
  );

  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.matches('.story__media, .faq__head')) {
      element.classList.add('reveal--right');
    }
    element.style.transitionDelay = `${(index % 4) * 75}ms`;
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }
});
