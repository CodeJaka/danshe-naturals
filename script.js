/* ═══════════════════════════════════════
   DANSHE NATURALS — app.js
   Products · Cart · Checkout · Search · Carousel
═══════════════════════════════════════ */
(function () {
  'use strict';

  /* ── PRODUCT DATA ─────────────────────────────── */
  const PRODUCTS = [
    { id:1,  name:'Aloe Hand Sanitizer',    cat:'Unisex',    buy:350,  price:500,  img:'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Gentle, alcohol-based hand sanitizer infused with soothing aloe vera. Kills 99.9% of germs without drying out your hands.' },
    { id:2,  name:'Micellar Water',          cat:'Unisex',    buy:480,  price:650,  img:'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Effortlessly removes makeup, dirt and impurities. Gentle enough for sensitive skin.' },
    { id:3,  name:'Lip Glow Oil',            cat:'Cosmetics', buy:550,  price:850,  img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80&auto=format&fit=crop', badge:'New', desc:'Nourishing lip oil that adds a glossy, natural tint while hydrating your lips all day.' },
    { id:4,  name:'Brow Styling Gel',        cat:'Cosmetics', buy:600,  price:900,  img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Long-lasting brow gel that keeps your brows perfectly groomed from morning to night.' },
    { id:5,  name:'Charcoal Peel-off Mask',  cat:'Skincare',  buy:650,  price:950,  img:'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Deep-cleansing activated charcoal peel-off mask that draws out impurities and unclogs pores.' },
    { id:6,  name:'Rosewater Toner',         cat:'Skincare',  buy:800,  price:1200, img:'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80&auto=format&fit=crop', badge:'Best Seller', desc:'Pure rosewater toner that hydrates, balances and preps skin for serums and moisturisers.' },
    { id:7,  name:'Tea Tree Face Wash',      cat:'Skincare',  buy:900,  price:1350, img:'https://images.unsplash.com/photo-1503236823255-94609f598e71?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Antibacterial tea tree face wash that fights acne, excess oil and blemishes gently.' },
    { id:8,  name:'Exfoliating Scrub',       cat:'Skincare',  buy:1100, price:1600, img:'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Natural exfoliating scrub with walnut shell powder and vitamin E for smooth, glowing skin.' },
    { id:9,  name:'Volumizing Mascara',      cat:'Cosmetics', buy:1200, price:1800, img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80&auto=format&fit=crop', badge:'New', desc:'Volumising, lengthening mascara for bold, dramatic lashes. Smudge-proof formula.' },
    { id:10, name:'Hydrating Cleanser',      cat:'Skincare',  buy:1300, price:1950, img:'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Gentle, creamy hydrating cleanser that removes impurities without stripping natural moisture.' },
    { id:11, name:'Clay Detox Mask',         cat:'Skincare',  buy:1400, price:2100, img:'https://images.unsplash.com/photo-1614164487355-f5bf6b0ee6e2?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Kaolin and bentonite clay mask that deeply detoxifies, minimises pores and clarifies skin.' },
    { id:12, name:'Peppermint Scalp Oil',    cat:'Haircare',  buy:1500, price:2200, img:'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Invigorating peppermint scalp oil that stimulates hair growth and soothes scalp irritation.' },
    { id:13, name:'Setting Powder',          cat:'Cosmetics', buy:1600, price:2400, img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Finely milled translucent setting powder that blurs pores and keeps makeup locked all day.' },
    { id:14, name:'Shea Body Butter',        cat:'Unisex',    buy:1700, price:2500, img:'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&q=80&auto=format&fit=crop', badge:'Best Seller', desc:'Rich, whipped shea body butter that deeply moisturises and leaves skin silky smooth.' },
    { id:15, name:'Rice Water Hair Rinse',   cat:'Haircare',  buy:1800, price:2600, img:'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Traditional rice water rinse that strengthens hair, adds shine and reduces breakage.' },
    { id:16, name:'Brightening Eye Cream',   cat:'Skincare',  buy:1900, price:2850, img:'https://images.unsplash.com/photo-1614164487355-f5bf6b0ee6e2?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Peptide-rich eye cream that reduces dark circles, puffiness and fine lines around the eyes.' },
    { id:17, name:'Sunscreen SPF 50',        cat:'Skincare',  buy:2000, price:3000, img:'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80&auto=format&fit=crop', badge:'SPF 50', desc:'Lightweight, non-greasy SPF 50 sunscreen with broad-spectrum UVA/UVB protection.' },
    { id:18, name:'Broad Spectrum Sunstick', cat:'Skincare',  buy:2100, price:3150, img:'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80&auto=format&fit=crop', badge:'SPF 50', desc:'Convenient SPF 50 sunstick for on-the-go protection. Perfect for reapplication.' },
    { id:19, name:'Glow Serum (Vitamin C)',  cat:'Skincare',  buy:2200, price:3300, img:'https://images.unsplash.com/photo-1503236823255-94609f598e71?w=400&q=80&auto=format&fit=crop', badge:'Best Seller', desc:'Potent Vitamin C serum that brightens, evens skin tone and boosts collagen production.' },
    { id:20, name:'Makeup Remover Balm',     cat:'Cosmetics', buy:2300, price:3450, img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Luxurious cleansing balm that melts away even waterproof makeup without irritation.' },
    { id:21, name:'Tinted Moisturizer',      cat:'Cosmetics', buy:2400, price:3600, img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Lightweight tinted moisturizer with SPF 20. Natural coverage with a dewy finish.' },
    { id:22, name:'Matte Foundation Pro',    cat:'Cosmetics', buy:2500, price:3800, img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Full-coverage matte foundation with a 24-hour wear formula. Available in 20 shades.' },
    { id:23, name:'Silk Finish Primer',      cat:'Cosmetics', buy:2600, price:3900, img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Silky primer that smooths skin texture, minimises pores and extends makeup wear.' },
    { id:24, name:'Biotin Lash Growth',      cat:'Cosmetics', buy:2700, price:4000, img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80&auto=format&fit=crop', badge:'New', desc:'Biotin-enriched lash serum that visibly thickens and lengthens lashes in 4 weeks.' },
    { id:25, name:'Night Repair Cream',      cat:'Skincare',  buy:2800, price:4200, img:'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Overnight repair cream with retinol and ceramides that restores skin while you sleep.' },
    { id:26, name:'Anti-Frizz Serum',        cat:'Haircare',  buy:2900, price:4350, img:'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Lightweight anti-frizz serum that tames flyaways and adds mirror-like shine to hair.' },
    { id:27, name:'Argan Oil Serum',         cat:'Haircare',  buy:3000, price:4500, img:'https://images.unsplash.com/photo-1603252110801-5c97735da2ec?w=400&q=80&auto=format&fit=crop', badge:'Best Seller', desc:'100% pure Moroccan argan oil serum for deeply nourished, glossy, frizz-free hair.' },
    { id:28, name:'Keratin Hair Mask',       cat:'Haircare',  buy:3100, price:4650, img:'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Professional-grade keratin hair mask that repairs damage and restores elasticity.' },
    { id:29, name:'Retinol Treatment',       cat:'Skincare',  buy:3200, price:4800, img:'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80&auto=format&fit=crop', badge:'', desc:'0.5% retinol treatment that accelerates cell renewal, fades dark spots and smooths texture.' },
    { id:30, name:'Hyaluronic Acid 2%',      cat:'Skincare',  buy:3300, price:4950, img:'https://images.unsplash.com/photo-1503236823255-94609f598e71?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Multi-molecular hyaluronic acid serum that delivers deep hydration at every skin layer.' },
    { id:31, name:'Nude Eyeshadow Palette',  cat:'Cosmetics', buy:3400, price:5100, img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80&auto=format&fit=crop', badge:'', desc:'12-shade nude eyeshadow palette with matte, shimmer and glitter finishes for every look.' },
    { id:32, name:'Velvet Lipstick Kit',     cat:'Cosmetics', buy:3500, price:5250, img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Set of 5 velvety matte lipsticks in curated nude, berry and red shades.' },
    { id:33, name:'Shimmer Body Oil',        cat:'Fragrance', buy:3600, price:5400, img:'https://images.unsplash.com/photo-1545289414-1316d3245eb1?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Luxurious shimmer body oil that leaves skin glowing, moisturised and beautifully scented.' },
    { id:34, name:'Lavender Diffuser Oil',   cat:'Wellness',  buy:3800, price:5700, img:'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=400&q=80&auto=format&fit=crop', badge:'', desc:'Pure lavender essential oil blend for diffusers. Promotes relaxation and restful sleep.' },
    { id:35, name:'Liquid Gold Face Oil',    cat:'Skincare',  buy:4000, price:6000, img:'https://images.unsplash.com/photo-1614164487355-f5bf6b0ee6e2?w=400&q=80&auto=format&fit=crop', badge:'Luxury', desc:'24-karat gold-infused face oil with rosehip and jojoba. The ultimate anti-aging treatment.' },
    { id:36, name:'Oud Luxury Perfume',      cat:'Fragrance', buy:4200, price:7500, img:'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80&auto=format&fit=crop', badge:'Luxury', desc:'Rich, complex oud perfume with notes of rose, amber and musky sandalwood. Long-lasting sillage.' },
    { id:37, name:'Santal Fragrance',        cat:'Fragrance', buy:4500, price:8000, img:'https://images.unsplash.com/photo-1545289414-1316d3245eb1?w=400&q=80&auto=format&fit=crop', badge:'Luxury', desc:'Warm, creamy santal fragrance with hints of vanilla and cedarwood. A signature scent.' },
  ];

  const OFFER_IDS   = [6,14,19,27,36,37,25,3];   // ids on sale
  const SALE_PCT    = 20;
  const BESTSELLERS = [6,19,14,27,36,17,25,3];
  const NEW_IDS     = [3,9,24,33,1,7,11,28];

  /* ── CART STATE ───────────────────────────────── */
  let cart = JSON.parse(localStorage.getItem('dn-cart') || '[]');
  function saveCart() { localStorage.setItem('dn-cart', JSON.stringify(cart)); }

  /* ── UTILS ────────────────────────────────────── */
  const fmt = n => 'KES ' + n.toLocaleString();
  const $ = id => document.getElementById(id);
  const $$ = sel => document.querySelectorAll(sel);

  function getById(id) { return PRODUCTS.find(p => p.id === id); }

  function salePrice(p) { return Math.round(p.price * (1 - SALE_PCT/100)); }

  /* ── RENDER PRODUCT CARD ─────────────────────── */
  function renderCard(p, isOffer = false) {
    const onSale = OFFER_IDS.includes(p.id);
    const displayPrice = isOffer ? salePrice(p) : p.price;
    const badgeHtml = p.badge ? `<div class="pc-badge${onSale ? ' sale' : ''}">${isOffer ? '-'+SALE_PCT+'%' : p.badge}</div>` : (onSale && isOffer ? `<div class="pc-badge sale">-${SALE_PCT}%</div>` : '');
    const origHtml = isOffer ? `<span class="pc-orig">${fmt(p.price)}</span><span class="pc-save">Save ${fmt(p.price - displayPrice)}</span>` : '';

    const div = document.createElement('div');
    div.className = 'product-card reveal-ready';
    div.dataset.id = p.id;
    div.innerHTML = `
      <div class="pc-img-wrap">
        <img class="pc-img" src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${badgeHtml}
        <div class="pc-actions">
          <button class="pca-btn" data-action="quickview" data-id="${p.id}">Quick View</button>
          <button class="pca-btn add" data-action="addcart" data-id="${p.id}">Add to Bag</button>
        </div>
      </div>
      <div class="pc-body">
        <div class="pc-cat">${p.cat}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-price-row">
          <span class="pc-price">${fmt(displayPrice)}</span>
          ${origHtml}
        </div>
      </div>
    `;
    return div;
  }

  /* ── POPULATE GRIDS ──────────────────────────── */
  function populateBestSellers() {
    const grid = $('bestSellersGrid');
    if (!grid) return;
    BESTSELLERS.slice(0, 8).forEach(id => {
      const p = getById(id);
      if (p) grid.appendChild(renderCard(p));
    });
    observe(grid);
  }

  function populateNewArrivals() {
    const grid = $('newArrivalsGrid');
    if (!grid) return;
    NEW_IDS.slice(0, 8).forEach(id => {
      const p = getById(id);
      if (p) grid.appendChild(renderCard(p));
    });
    observe(grid);
  }

  function populateFragrances() {
    const grid = $('fragGrid');
    if (!grid) return;
    PRODUCTS.filter(p => p.cat === 'Fragrance').forEach(p => grid.appendChild(renderCard(p)));
    observe(grid);
  }

  function populateShop(cat = 'all', sort = 'default') {
    const grid = $('shopGrid');
    if (!grid) return;
    grid.innerHTML = '';
    let list = cat === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.cat === cat);
    if (sort === 'price-asc')  list.sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a,b) => b.price - a.price);
    if (sort === 'name-asc')   list.sort((a,b) => a.name.localeCompare(b.name));
    list.forEach(p => grid.appendChild(renderCard(p)));
    $('shopCount').textContent = list.length + ' product' + (list.length !== 1 ? 's' : '');
    $('shopTitle').textContent = cat === 'all' ? 'All Products' : cat;
    observe(grid);
  }

  function populateOffers() {
    const grid = $('offersGrid');
    if (!grid) return;
    OFFER_IDS.forEach(id => {
      const p = getById(id);
      if (!p) return;
      const sale = salePrice(p);
      const div = document.createElement('div');
      div.className = 'offer-card reveal-ready';
      div.innerHTML = `
        <div class="oc-img" style="background:url('${p.img}') center/cover">
          <div class="oc-badge">-${SALE_PCT}%</div>
        </div>
        <div class="oc-body">
          <div class="pc-cat">${p.cat}</div>
          <div class="oc-name">${p.name}</div>
          <div class="oc-prices">
            <span class="oc-sale">${fmt(sale)}</span>
            <span class="oc-orig">${fmt(p.price)}</span>
          </div>
          <button class="btn-dark sm" data-action="addcart" data-id="${id}">Add to Bag</button>
        </div>
      `;
      grid.appendChild(div);
    });
    observe(grid);
  }

  /* ── CART LOGIC ──────────────────────────────── */
  function addToCart(id) {
    id = parseInt(id);
    const p = getById(id);
    if (!p) return;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty++;
    else cart.push({ id, qty: 1, price: p.price, name: p.name, img: p.img, cat: p.cat });
    saveCart();
    renderCart();
    openCart();
    animateBadge();
  }

  function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart(); renderCart();
  }

  function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else { saveCart(); renderCart(); }
  }

  function cartTotal() { return cart.reduce((s,i) => s + i.price * i.qty, 0); }
  function cartCount() { return cart.reduce((s,i) => s + i.qty, 0); }

  function renderCart() {
    const items = $('cdItems');
    const empty = $('cdEmpty');
    const footer = $('cdFooter');
    const count  = $('cdCount');
    const sub    = $('cdSubtotal');
    const badge  = $('cartBadge');
    const n = cartCount();

    count.textContent = '(' + n + ')';
    badge.textContent = n;
    badge.classList.toggle('show', n > 0);

    // Remove old items (keep empty div)
    items.querySelectorAll('.cd-item').forEach(el => el.remove());

    if (cart.length === 0) {
      empty.style.display = 'block';
      footer.style.display = 'none';
    } else {
      empty.style.display = 'none';
      footer.style.display = 'block';
      sub.textContent = fmt(cartTotal());
      $('modalTotal').textContent = fmt(cartTotal());

      cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cd-item';
        div.innerHTML = `
          <img class="cdi-img" src="${item.img}" alt="${item.name}" loading="lazy"/>
          <div class="cdi-info">
            <h5>${item.name}</h5>
            <span>${item.cat}</span>
            <div class="cdi-controls">
              <button class="qty-btn" data-delta="-1" data-id="${item.id}">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" data-delta="1" data-id="${item.id}">+</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:.4rem">
            <span class="cdi-price">${fmt(item.price * item.qty)}</span>
            <button class="cdi-remove" data-remove="${item.id}">✕</button>
          </div>
        `;
        items.appendChild(div);
      });
    }
  }

  function animateBadge() {
    const b = $('cartBadge');
    b.style.transform = 'scale(1.4)';
    setTimeout(() => { b.style.transform = ''; }, 220);
  }

  /* ── CART DRAWER ─────────────────────────────── */
  function openCart() {
    $('cartDrawer').classList.add('open');
    $('cartOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    $('cartDrawer').classList.remove('open');
    $('cartOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  $('cartBtn').addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  $('cartOverlay').addEventListener('click', closeCart);

  $('cdItems').addEventListener('click', e => {
    const qb = e.target.closest('.qty-btn');
    if (qb) { changeQty(parseInt(qb.dataset.id), parseInt(qb.dataset.delta)); return; }
    const rb = e.target.closest('[data-remove]');
    if (rb) removeFromCart(parseInt(rb.dataset.remove));
  });

  /* ── CHECKOUT ────────────────────────────────── */
  $('checkoutBtn').addEventListener('click', () => {
    closeCart();
    $('modalTotal').textContent = fmt(cartTotal());
    $('checkoutModal').classList.add('open');
    $('modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  function closeModal() {
    $('checkoutModal').classList.remove('open');
    $('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
    // Reset form view
    setTimeout(() => {
      $('cmFormView').style.display = 'block';
      $('cmSuccessView').style.display = 'none';
    }, 300);
  }

  $('cmClose').addEventListener('click', closeModal);
  $('modalOverlay').addEventListener('click', closeModal);

  // Payment method selection
  $$('.pay-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      $$('.pay-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input').checked = true;
    });
  });

  $('orderForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get('fname') + ' ' + fd.get('lname');
    const phone = fd.get('phone');
    const method = fd.get('payment');
    const total = cartTotal();

    $('cmFormView').style.display = 'none';
    $('cmSuccessView').style.display = 'block';

    $('successMsg').textContent = `Thank you ${name}! Your order of ${fmt(total)} has been placed. We'll confirm via ${phone}.`;

    const instructions = $('payInstructions');
    if (method === 'mpesa') {
      instructions.innerHTML = `
        <strong>M-Pesa Payment Instructions</strong>
        <p>1. Go to M-Pesa on your phone</p>
        <p>2. Select <strong>Lipa Na M-Pesa → Send Money / Paybill</strong></p>
        <p>3. Enter amount: <strong>${fmt(total)}</strong></p>
        <p>4. Send to: <strong>${phone.replace(/\s/g,'')}</strong> or our paybill (details via WhatsApp)</p>
        <p>5. Use your name as the reference</p>
        <p>📞 WhatsApp us the M-Pesa confirmation message to +254 700 000 000</p>
      `;
    } else {
      instructions.innerHTML = `
        <strong>Airtel Money Payment Instructions</strong>
        <p>1. Dial <strong>*185#</strong> on your Airtel line</p>
        <p>2. Select <strong>Send Money</strong></p>
        <p>3. Enter amount: <strong>${fmt(total)}</strong></p>
        <p>4. We will send you payment details via <strong>${phone}</strong></p>
        <p>📞 WhatsApp us on +254 700 000 000 to confirm your order</p>
      `;
    }

    // Clear cart
    cart = [];
    saveCart();
    renderCart();
  });

  $('continueShopping').addEventListener('click', () => {
    closeModal();
  });

  /* ── QUICK VIEW ──────────────────────────────── */
  function openQuickView(id) {
    const p = getById(parseInt(id));
    if (!p) return;
    const onSale = OFFER_IDS.includes(p.id);
    const displayPrice = onSale ? salePrice(p) : p.price;
    $('qvInner').innerHTML = `
      <div class="qvi-img" style="background:url('${p.img}') center/cover"></div>
      <div class="qvi-body">
        <div class="qvi-cat">${p.cat}</div>
        <div class="qvi-name">${p.name}</div>
        <div>
          <span class="qvi-price">${fmt(displayPrice)}</span>
          ${onSale ? `<span class="qvi-orig">${fmt(p.price)}</span>` : ''}
        </div>
        <p class="qvi-desc">${p.desc}</p>
        <div class="qvi-actions">
          <div class="qvi-qty">
            <button class="qvq-btn" id="qvMinus">−</button>
            <span class="qvq-num" id="qvQty">1</span>
            <button class="qvq-btn" id="qvPlus">+</button>
          </div>
          <button class="btn-dark" id="qvAdd">Add to Bag</button>
        </div>
      </div>
    `;
    $('quickView').classList.add('open');
    $('qvOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';

    let qty = 1;
    $('qvPlus').onclick  = () => { qty++; $('qvQty').textContent = qty; };
    $('qvMinus').onclick = () => { if (qty > 1) { qty--; $('qvQty').textContent = qty; } };
    $('qvAdd').onclick   = () => {
      for (let i = 0; i < qty; i++) addToCart(id);
      closeQV();
    };
  }

  function closeQV() {
    $('quickView').classList.remove('open');
    $('qvOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  $('qvClose').addEventListener('click', closeQV);
  $('qvOverlay').addEventListener('click', closeQV);

  /* ── HERO CAROUSEL ───────────────────────────── */
  const hc = $('heroCarousel');
  if (hc) {
    const slides = hc.querySelectorAll('.hc-slide');
    const dotsW  = $('hcDots');
    const curr   = $('hcCurr');
    const total  = $('hcTotal');
    let idx = 0, timer = null;

    total.textContent = String(slides.length).padStart(2,'0');

    slides.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'hc-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsW.appendChild(d);
    });

    function syncUI() {
      dotsW.querySelectorAll('.hc-dot').forEach((d,i) => d.classList.toggle('active', i === idx));
      curr.textContent = String(idx + 1).padStart(2,'0');
    }

    function goTo(to) {
      if (to === idx) return;
      slides[idx].classList.add('leaving');
      slides[idx].classList.remove('active');
      const prev = slides[idx];
      setTimeout(() => prev.classList.remove('leaving'), 700);
      idx = ((to % slides.length) + slides.length) % slides.length;
      slides[idx].classList.add('active');
      syncUI();
      reset();
    }

    function reset() { clearInterval(timer); timer = setInterval(() => goTo(idx + 1), 4500); }

    $('hcPrev').addEventListener('click', () => goTo(idx - 1));
    $('hcNext').addEventListener('click', () => goTo(idx + 1));

    let ts = 0;
    hc.addEventListener('touchstart', e => { ts = e.touches[0].clientX; }, { passive: true });
    hc.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - ts; if (Math.abs(dx) > 50) goTo(dx < 0 ? idx + 1 : idx - 1); });
    hc.addEventListener('mouseenter', () => clearInterval(timer));
    hc.addEventListener('mouseleave', reset);
    reset();
  }

  /* ── SEARCH ──────────────────────────────────── */
  $('searchToggle').addEventListener('click', () => {
    $('searchBar').classList.toggle('open');
    if ($('searchBar').classList.contains('open')) $('searchInput').focus();
  });
  $('searchClose').addEventListener('click', () => {
    $('searchBar').classList.remove('open');
    $('searchInput').value = '';
    $('searchResults').innerHTML = '';
  });

  $('searchInput').addEventListener('input', function () {
    const q = this.value.trim().toLowerCase();
    const res = $('searchResults');
    res.innerHTML = '';
    if (q.length < 2) return;
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)).slice(0, 8);
    matches.forEach(p => {
      const div = document.createElement('div');
      div.className = 'sr-card';
      div.innerHTML = `<img class="src-img" src="${p.img}" alt="${p.name}" loading="lazy"/><div class="src-body"><div class="src-name">${p.name}</div><div class="src-price">${fmt(p.price)}</div></div>`;
      div.addEventListener('click', () => {
        $('searchBar').classList.remove('open');
        $('searchInput').value = '';
        res.innerHTML = '';
        openQuickView(p.id);
      });
      res.appendChild(div);
    });
  });

  /* ── SHOP FILTER / SORT ──────────────────────── */
  let shopCat = 'all', shopSort = 'default';

  $('shopFilters').addEventListener('click', e => {
    const btn = e.target.closest('.sf-btn');
    if (!btn) return;
    $$('.sf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    shopCat = btn.dataset.cat;
    populateShop(shopCat, shopSort);
  });

  $('sortSelect').addEventListener('change', function () {
    shopSort = this.value;
    populateShop(shopCat, shopSort);
  });

  /* ── SPA NAVIGATION ──────────────────────────── */
  let cur = 'home', busy = false;

  function go(pageId, cat) {
    if (pageId === cur && !cat && busy) return;
    const tgt = $('page-' + pageId);
    if (!tgt) return;

    if (pageId !== cur) {
      busy = true;
      const prev = $('page-' + cur);
      if (prev) {
        prev.style.cssText = 'opacity:0;transform:translateY(-8px);transition:opacity .22s ease,transform .22s ease';
        setTimeout(() => { prev.classList.remove('active','visible'); prev.style.cssText=''; }, 230);
      }
      setTimeout(() => {
        tgt.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'instant' });
        requestAnimationFrame(() => requestAnimationFrame(() => {
          tgt.classList.add('visible');
          busy = false;
        }));
      }, 200);
      cur = pageId;
    }

    // Close nav
    $('navLinks').classList.remove('open');
    $('hamburger').classList.remove('open');

    // Shop category
    if (pageId === 'shop') {
      if (cat && cat !== 'all') {
        shopCat = cat;
        $$('.sf-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
      }
      populateShop(shopCat, shopSort);
    }

    $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === pageId));
  }

  /* ── GLOBAL CLICK DELEGATION ─────────────────── */
  document.addEventListener('click', e => {
    // data-page navigation
    const navEl = e.target.closest('[data-page]');
    if (navEl && !navEl.closest('.dropdown-menu') === false || navEl) {
      // Check it's not an anchor with href (GlobalGiving links)
      if (navEl && navEl.tagName !== 'A' && navEl.dataset.page) {
        e.preventDefault();
        const cat = navEl.dataset.cat || null;
        go(navEl.dataset.page, cat);
        return;
      }
    }

    // Product actions
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      e.stopPropagation();
      const { action, id } = actionEl.dataset;
      if (action === 'addcart') { addToCart(id); return; }
      if (action === 'quickview') { openQuickView(id); return; }
    }
  });

  /* ── NAVBAR ──────────────────────────────────── */
  const navbar = $('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  $('hamburger').addEventListener('click', e => {
    e.stopPropagation();
    $('hamburger').classList.toggle('open');
    $('navLinks').classList.toggle('open');
  });

  document.addEventListener('click', e => {
    if ($('navLinks').classList.contains('open') && !navbar.contains(e.target)) {
      $('navLinks').classList.remove('open');
      $('hamburger').classList.remove('open');
    }
  });

  /* ── CONTACT FORM ────────────────────────────── */
  const cForm = $('contactForm');
  if (cForm) {
    cForm.addEventListener('submit', async e => {
      e.preventDefault();
      const btn  = $('cfBtn');
      const txt  = $('cfTxt');
      const load = $('cfLoad');
      const ok   = $('cfOk');
      const err  = $('cfErr');
      btn.disabled = true;
      txt.style.display = 'none';
      load.style.display = 'inline';
      ok.style.display = err.style.display = 'none';
      // Simulate send (replace with emailjs.sendForm for production)
      await new Promise(r => setTimeout(r, 1200));
      ok.style.display = 'block';
      cForm.reset();
      btn.disabled = false;
      txt.style.display = 'inline';
      load.style.display = 'none';
    });
  }

  /* ── SCROLL REVEAL ───────────────────────────── */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); revObs.unobserve(e.target); }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

  function observe(scope) {
    (scope || document).querySelectorAll('.reveal-ready').forEach(el => {
      if (!el.classList.contains('revealed')) revObs.observe(el);
    });
  }

  /* ── INIT ────────────────────────────────────── */
  function init() {
    populateBestSellers();
    populateNewArrivals();
    populateFragrances();
    populateOffers();
    renderCart();

    const home = $('page-home');
    home.classList.add('active');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      home.classList.add('visible');
      observe(home);
    }));
    $$('.nav-link[data-page="home"]').forEach(l => l.classList.add('active'));
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();

})();