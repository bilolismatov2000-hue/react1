// ===== BILOL MARKET — app.js =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== LOADER =====
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);
  document.body.style.overflow = 'hidden';

  // ===== PRODUCTS DATA =====
  const allProducts = [
    {
      id: 1, name: "Yangi qizil olma", cat: "Meva & Sabzavot", catKey: "meva",
      price: "12,000", oldPrice: null, badge: "yangi", filter: "yangi",
      img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80",
      rating: 5, reviews: 128
    },
    {
      id: 2, name: "Tarvuz (1 kg)", cat: "Meva & Sabzavot", catKey: "meva",
      price: "4,500", oldPrice: "6,000", badge: "aksiya", filter: "aksiya",
      img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80",
      rating: 4, reviews: 95
    },
    {
      id: 3, name: "Muzlatilgan tovuq go'shti", cat: "Go'sht & Baliq", catKey: "go",
      price: "38,000", oldPrice: null, badge: "top", filter: "top",
      img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80",
      rating: 5, reviews: 210
    },
    {
      id: 4, name: "Toshkent non (klassik)", cat: "Non & Shirinlik", catKey: "non",
      price: "5,000", oldPrice: null, badge: "mahalliy", filter: "mahalliy",
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80",
      rating: 5, reviews: 340
    },
    {
      id: 5, name: "Sut mahsuloti (1L)", cat: "Sut mahsulotlari", catKey: "sut",
      price: "9,500", oldPrice: "12,000", badge: "aksiya", filter: "aksiya",
      img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80",
      rating: 4, reviews: 87
    },
    {
      id: 6, name: "Pomidor (1 kg)", cat: "Meva & Sabzavot", catKey: "meva",
      price: "7,000", oldPrice: null, badge: "yangi", filter: "yangi",
      img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80",
      rating: 4, reviews: 65
    },
    {
      id: 7, name: "Kolbasa assortiment", cat: "Go'sht & Baliq", catKey: "go",
      price: "45,000", oldPrice: "52,000", badge: "aksiya", filter: "aksiya",
      img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
      rating: 4, reviews: 150
    },
    {
      id: 8, name: "Limon (1 kg)", cat: "Meva & Sabzavot", catKey: "meva",
      price: "15,000", oldPrice: null, badge: "top", filter: "top",
      img: "https://images.unsplash.com/photo-1571576896467-ae00bef59e56?w=400&q=80",
      rating: 5, reviews: 230
    },
    {
      id: 9, name: "Shirin pechene (500g)", cat: "Non & Shirinlik", catKey: "non",
      price: "22,000", oldPrice: "28,000", badge: "aksiya", filter: "aksiya",
      img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80",
      rating: 4, reviews: 75
    },
    {
      id: 10, name: "Uzum (1 kg)", cat: "Meva & Sabzavot", catKey: "meva",
      price: "18,000", oldPrice: null, badge: "mahalliy", filter: "mahalliy",
      img: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&q=80",
      rating: 5, reviews: 180
    },
    {
      id: 11, name: "Sharbat To'yona (1L)", cat: "Ichimliklar", catKey: "ich",
      price: "13,000", oldPrice: "16,000", badge: "top", filter: "top",
      img: "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=400&q=80",
      rating: 4, reviews: 112
    },
    {
      id: 12, name: "Bosma pishloq (200g)", cat: "Sut mahsulotlari", catKey: "sut",
      price: "28,000", oldPrice: null, badge: "yangi", filter: "yangi",
      img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80",
      rating: 5, reviews: 91
    },
  ];

  const offerProducts = [
    {
      id: 101, name: "Banan (1 kg) — Ekvador", discount: "-40%",
      price: "14,000", oldPrice: "24,000",
      img: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&q=80"
    },
    {
      id: 102, name: "Parhez yogurt Danone (500g)", discount: "-35%",
      price: "18,500", oldPrice: "28,500",
      img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80"
    },
    {
      id: 103, name: "Bilol Tort (1 kg)", discount: "-25%",
      price: "65,000", oldPrice: "86,000",
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80"
    },
    {
      id: 104, name: "Tarvuz katta (5-7 kg)", discount: "-30%",
      price: "35,000", oldPrice: "50,000",
      img: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&q=80"
    },
    {
      id: 105, name: "Qovoq sharbati (1L)", discount: "-20%",
      price: "9,000", oldPrice: "11,200",
      img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80"
    },
    {
      id: 106, name: "Bilol Tort (Shokolad)", discount: "-45%",
      price: "48,000", oldPrice: "87,000",
      img: "https://images.unsplash.com/photo-1587241321921-91a834d6d191?w=400&q=80"
    },
  ];

  // ===== CART =====
  let cart = JSON.parse(localStorage.getItem('bilolCart') || '[]');
  
  function saveCart() {
    localStorage.setItem('bilolCart', JSON.stringify(cart));
    updateCartUI();
  }

  function addToCart(product) {
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart();
    showToast(`"${product.name}" savatga qo'shildi! 🛒`);
  }

  function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
  }

  function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
  }

  function getTotalItems() {
    return cart.reduce((sum, i) => sum + i.qty, 0);
  }

  function getTotalPrice() {
    return cart.reduce((sum, i) => {
      const p = parseInt(i.price.replace(/,/g, ''));
      return sum + p * i.qty;
    }, 0);
  }

  function formatPrice(n) {
    return n.toLocaleString('uz-UZ') + " so'm";
  }

  function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const total = getTotalItems();
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';

    const body = document.getElementById('cartBody');
    const footer = document.getElementById('cartFooter');

    if (cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <i class="fas fa-shopping-basket"></i>
          <p>Savat bo'sh</p>
          <a href="#products" class="btn-primary" onclick="closeCart()">Xarid qilish</a>
        </div>`;
      footer.innerHTML = '';
    } else {
      body.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${item.price} so'm</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      `).join('');
      
      footer.innerHTML = `
        <div class="cart-total">
          <span>Jami:</span>
          <strong>${formatPrice(getTotalPrice())}</strong>
        </div>
        <button class="btn-primary full-width" onclick="checkout()">
          Buyurtma berish <i class="fas fa-arrow-right"></i>
        </button>
      `;
    }
  }

  window.changeQty = changeQty;
  window.removeFromCart = removeFromCart;
  window.closeCart = () => {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
  };
  window.checkout = () => {
    showToast('Buyurtmangiz qabul qilindi! Tez kunda siz bilan bog\'lanamiz 🎉');
    cart = [];
    saveCart();
    window.closeCart();
  };

  // Cart open/close
  document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
  });
  document.getElementById('cartOverlay').addEventListener('click', window.closeCart);
  document.getElementById('cartClose').addEventListener('click', window.closeCart);

  updateCartUI();

  // ===== RENDER PRODUCTS =====
  let currentFilter = 'all';
  let showCount = 8;

  function renderStars(count) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
      s += i <= count ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
    }
    return s;
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const filtered = currentFilter === 'all'
      ? allProducts
      : allProducts.filter(p => p.filter === currentFilter);
    const visible = filtered.slice(0, showCount);

    grid.innerHTML = visible.map(p => `
      <div class="product-card" data-aos>
        <div class="product-img">
          <img src="${p.img}" alt="${p.name}" loading="lazy"/>
          <span class="product-badge badge-${p.badge}">${
            p.badge === 'yangi' ? 'Yangi' :
            p.badge === 'aksiya' ? 'Aksiya' :
            p.badge === 'top' ? 'TOP' : 'Mahalliy'
          }</span>
          <button class="product-wishlist" onclick="toggleWishlist(this)">
            <i class="far fa-heart"></i>
          </button>
        </div>
        <div class="product-info">
          <div class="product-cat">${p.cat}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="stars">${renderStars(p.rating)}</span>
            <span>(${p.reviews})</span>
          </div>
          <div class="product-price-row">
            <div class="product-price">
              <span class="price-current">${p.price} so'm</span>
              ${p.oldPrice ? `<span class="price-old">${p.oldPrice} so'm</span>` : ''}
            </div>
            <button class="add-to-cart" onclick='addToCart(${JSON.stringify(p)})'>
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.style.display = filtered.length > showCount ? 'inline-flex' : 'none';
  }

  window.addToCart = addToCart;
  window.toggleWishlist = (btn) => {
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    icon.className = btn.classList.contains('active') ? 'fas fa-heart' : 'far fa-heart';
    icon.style.color = btn.classList.contains('active') ? 'var(--red)' : '';
    showToast(btn.classList.contains('active') ? 'Istaklar ro\'yxatiga qo\'shildi ❤️' : 'Istaklar ro\'yxatidan o\'chirildi');
  };

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      showCount = 8;
      renderProducts();
    });
  });

  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    showCount += 4;
    renderProducts();
  });

  renderProducts();

  // ===== RENDER OFFERS =====
  function renderOffers() {
    const grid = document.getElementById('offersGrid');
    grid.innerHTML = offerProducts.map(p => `
      <div class="offer-card">
        <div class="offer-img">
          <img src="${p.img}" alt="${p.name}" loading="lazy"/>
          <div class="offer-discount">${p.discount}</div>
        </div>
        <div class="offer-body">
          <h4>${p.name}</h4>
          <div class="offer-prices">
            <span class="offer-new">${p.price} so'm</span>
            <span class="offer-old">${p.oldPrice} so'm</span>
          </div>
          <button class="add-to-cart" style="width:100%;border-radius:10px;height:40px;gap:8px;font-size:14px;font-weight:700;font-family:var(--font-body);"
            onclick='addToCart({id:${p.id},name:"${p.name}",price:"${p.price}",img:"${p.img}"})'>
            <i class="fas fa-shopping-cart"></i> Savatga qo'shish
          </button>
        </div>
      </div>
    `).join('');
  }
  renderOffers();

  // ===== HERO SLIDER =====
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('sliderDots');
  let currentSlide = 0;
  let sliderInterval;

  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    document.querySelectorAll('.slider-dot')[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    document.querySelectorAll('.slider-dot')[currentSlide].classList.add('active');
  }

  function startSlider() {
    sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  document.getElementById('sliderPrev').addEventListener('click', () => {
    clearInterval(sliderInterval);
    goToSlide(currentSlide - 1);
    startSlider();
  });
  document.getElementById('sliderNext').addEventListener('click', () => {
    clearInterval(sliderInterval);
    goToSlide(currentSlide + 1);
    startSlider();
  });

  startSlider();

  // ===== COUNTDOWN =====
  function setCountdown() {
    const now = new Date();
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    let diff = Math.max(0, end - now);

    const h = Math.floor(diff / 3600000);
    diff %= 3600000;
    const m = Math.floor(diff / 60000);
    diff %= 60000;
    const s = Math.floor(diff / 1000);

    document.getElementById('cdH').textContent = String(h).padStart(2, '0');
    document.getElementById('cdM').textContent = String(m).padStart(2, '0');
    document.getElementById('cdS').textContent = String(s).padStart(2, '0');
  }
  setCountdown();
  setInterval(setCountdown, 1000);

  // ===== TESTIMONIALS SLIDER =====
  const testCards = document.querySelectorAll('.test-card');
  let currentTest = 0;

  function goToTest(n) {
    testCards[currentTest].classList.remove('active');
    currentTest = (n + testCards.length) % testCards.length;
    testCards[currentTest].classList.add('active');
  }

  document.getElementById('testPrev').addEventListener('click', () => goToTest(currentTest - 1));
  document.getElementById('testNext').addEventListener('click', () => goToTest(currentTest + 1));
  setInterval(() => goToTest(currentTest + 1), 5000);

  // ===== COUNTERS =====
  function animateCounter(el, target) {
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = start.toLocaleString();
    }, 16);
  }

  const counters = document.querySelectorAll('.counter-item');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target.querySelector('.counter-num');
        const target = parseInt(e.target.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  // ===== NAVBAR =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });

    const btn = document.getElementById('backToTop');
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  });

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('mobile-open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('mobile-open');
    });
  });

  const searchBtn = document.getElementById('searchBtn');
  const searchBar = document.getElementById('searchBar');
  searchBtn.addEventListener('click', () => {
    searchBar.classList.toggle('active');
    if (searchBar.classList.contains('active')) {
      document.getElementById('searchInput').focus();
    }
  });

  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = 'Yuborish <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      document.getElementById('formSuccess').classList.add('show');
      e.target.reset();
      setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 4000);
    }, 1500);
  });
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.cat-card, .product-card, .offer-card, .banner, .af-item, .ci-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    revealObserver.observe(el);
  });

  console.log('%cBilol Market — Sifat va Qulaylik!', 'color: #16a34a; font-size: 20px; font-weight: bold;');
});