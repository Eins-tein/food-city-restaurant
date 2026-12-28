/* ==========================================================================
   FOOD CITY RESTAURANT — Shared State, Theme & Predictive Inventory Engine
   ========================================================================== */

const FC_STORAGE = {
  CART: 'fc_cart',
  ORDERS: 'fc_orders',
  RESERVATIONS: 'fc_reservations',
  EVENTS: 'fc_events',
  INVENTORY: 'fc_inventory',
  ROLE: 'fc_active_role',
  THEME: 'fc_theme',
};

const FC_MENU = [
  // Ghanaian (12)
  { id: 'gh-1', name: 'Jollof & Grilled Chicken', category: 'ghanaian', price: 125, image: 'assets/images/food/ghanaian/jollof-grilled-chicken.jpg', desc: 'Smoky party Jollof, flame-grilled chicken, plantains, and black shito.', recipe: [{ sku: 'INV-RICE', qty: 0.25 }, { sku: 'INV-CHKN', qty: 0.35 }, { sku: 'INV-PLNT', qty: 0.2 }] },
  { id: 'gh-2', name: 'Banku & Grilled Tilapia', category: 'ghanaian', price: 160, image: 'assets/images/food/ghanaian/banku-grilled-tilapia.jpg', desc: 'Charcoal-grilled tilapia with banku, shito, onions, and lime.', recipe: [{ sku: 'INV-TILA', qty: 1 }, { sku: 'INV-SHTO', qty: 0.08 }] },
  { id: 'gh-3', name: 'Fufu & Goat Light Soup', category: 'ghanaian', price: 140, image: 'assets/images/food/ghanaian/fufu-light-soup.jpg', desc: 'Pounded fufu in aromatic spicy light soup with tender goat.', recipe: [{ sku: 'INV-GOAT', qty: 0.35 }, { sku: 'INV-PLNT', qty: 0.25 }] },
  { id: 'gh-4', name: 'Fufu & Groundnut Soup', category: 'ghanaian', price: 145, image: 'assets/images/food/ghanaian/fufu-groundnut-soup.jpg', desc: 'Rich peanut soup with beef, oxtail, and garden egg.', recipe: [{ sku: 'INV-BEEF', qty: 0.3 }, { sku: 'INV-GNUT', qty: 0.12 }] },
  { id: 'gh-5', name: 'Waakye Special', category: 'ghanaian', price: 115, image: 'assets/images/food/ghanaian/waakye-accompaniments.jpg', desc: 'Banana-leaf waakye with gari, spaghetti, egg, plantain, and stew.', recipe: [{ sku: 'INV-RICE', qty: 0.22 }, { sku: 'INV-SHTO', qty: 0.08 }, { sku: 'INV-PLNT', qty: 0.15 }] },
  { id: 'gh-6', name: 'Kenkey & Fried Fish', category: 'ghanaian', price: 120, image: 'assets/images/food/ghanaian/kenkey-fried-fish.jpg', desc: 'Ga kenkey served with crispy fried fish and pepper sauce.', recipe: [{ sku: 'INV-TILA', qty: 0.8 }, { sku: 'INV-SHTO', qty: 0.08 }] },
  { id: 'gh-7', name: 'Tuo Zaafi & Ayoyo', category: 'ghanaian', price: 130, image: 'assets/images/food/ghanaian/tuo-zaafi-ayoyo.jpg', desc: 'Northern TZ with silky ayoyo soup and braised beef.', recipe: [{ sku: 'INV-BEEF', qty: 0.3 }] },
  { id: 'gh-8', name: 'Kelewele Bowl', category: 'ghanaian', price: 65, image: 'assets/images/food/ghanaian/kelewele.jpg', desc: 'Ginger-chili spiced ripe plantains with roasted peanuts.', recipe: [{ sku: 'INV-PLNT', qty: 0.35 }, { sku: 'INV-GNUT', qty: 0.08 }] },
  { id: 'gh-9', name: 'Red Red & Plantain', category: 'ghanaian', price: 105, image: 'assets/images/food/ghanaian/red-red.jpg', desc: 'Black-eyed peas stew with fried plantain, fish, and avocado.', recipe: [{ sku: 'INV-PLNT', qty: 0.25 }, { sku: 'INV-OIL', qty: 0.08 }] },
  { id: 'gh-10', name: 'Ampesi & Kontomire', category: 'ghanaian', price: 115, image: 'assets/images/food/ghanaian/ampesi-kontomire.jpg', desc: 'Boiled yam and plantain with cocoyam leaf stew and egg.', recipe: [{ sku: 'INV-PLNT', qty: 0.25 }, { sku: 'INV-OIL', qty: 0.06 }] },
  { id: 'gh-11', name: 'Omo Tuo & Groundnut', category: 'ghanaian', price: 125, image: 'assets/images/food/ghanaian/omo-tuo.jpg', desc: 'Soft mashed rice balls in rich groundnut soup.', recipe: [{ sku: 'INV-RICE', qty: 0.25 }, { sku: 'INV-GNUT', qty: 0.15 }] },
  { id: 'gh-12', name: 'Guinea Fowl Jollof', category: 'ghanaian', price: 175, image: 'assets/images/food/ghanaian/guinea-fowl-jollof.jpg', desc: 'Flame-grilled guinea fowl over smoky Jollof and coleslaw.', recipe: [{ sku: 'INV-RICE', qty: 0.25 }, { sku: 'INV-CHKN', qty: 0.4 }] },

  // International (8)
  { id: 'int-1', name: 'Chicken Fried Rice', category: 'international', price: 120, image: 'assets/images/food/international/chicken-fried-rice.jpg', desc: 'Wok-tossed rice with glazed chicken, vegetables, and sesame.', recipe: [{ sku: 'INV-RICE', qty: 0.25 }, { sku: 'INV-CHKN', qty: 0.25 }, { sku: 'INV-OIL', qty: 0.05 }] },
  { id: 'int-2', name: 'Signature Beef Burger', category: 'international', price: 145, image: 'assets/images/food/international/beef-burger-fries.jpg', desc: 'Brioche cheeseburger with crisp fries and house dip.', recipe: [{ sku: 'INV-BEEF', qty: 0.25 }, { sku: 'INV-OIL', qty: 0.08 }] },
  { id: 'int-3', name: 'Creamy Chicken Alfredo', category: 'international', price: 155, image: 'assets/images/food/international/chicken-alfredo.jpg', desc: 'Fettuccine with grilled chicken, mushrooms, and parmesan.', recipe: [{ sku: 'INV-CHKN', qty: 0.25 }] },
  { id: 'int-4', name: 'Margherita Pizza', category: 'international', price: 150, image: 'assets/images/food/international/margherita-pizza.jpg', desc: 'Stone-baked crust, crushed tomato, mozzarella, and basil.', recipe: [{ sku: 'INV-OIL', qty: 0.04 }] },
  { id: 'int-5', name: 'Grilled Chicken Caesar', category: 'international', price: 110, image: 'assets/images/food/international/chicken-caesar-salad.jpg', desc: 'Romaine, grill-marked chicken, croutons, and shaved parmesan.', recipe: [{ sku: 'INV-CHKN', qty: 0.22 }] },
  { id: 'int-6', name: 'Beef Tacos', category: 'international', price: 125, image: 'assets/images/food/international/beef-tacos.jpg', desc: 'Three corn tortillas with braised beef, radish, and salsa.', recipe: [{ sku: 'INV-BEEF', qty: 0.22 }] },
  { id: 'int-7', name: 'Chicken Shawarma Wrap', category: 'international', price: 95, image: 'assets/images/food/international/chicken-shawarma.jpg', desc: 'Toasted wrap with garlic sauce, pickles, and fries.', recipe: [{ sku: 'INV-CHKN', qty: 0.2 }] },
  { id: 'int-8', name: 'Chocolate Brownie', category: 'international', price: 75, image: 'assets/images/food/international/chocolate-brownie.jpg', desc: 'Warm fudgy brownie with vanilla ice cream.', recipe: [] },

  // Drinks & Breakfast (4)
  { id: 'drk-1', name: 'Fresh Pineapple Juice', category: 'drinks', price: 35, image: 'assets/images/food/drinks/pineapple-juice.jpg', desc: 'Chilled pressed Ghanaian pineapple with mint.', recipe: [{ sku: 'INV-PINE', qty: 0.4 }] },
  { id: 'drk-2', name: 'Spiced Sobolo', category: 'drinks', price: 35, image: 'assets/images/food/drinks/sobolo.jpg', desc: 'Hibiscus cooler infused with ginger, cloves, and citrus.', recipe: [{ sku: 'INV-SOBL', qty: 0.12 }] },
  { id: 'drk-3', name: 'Mango Smoothie', category: 'drinks', price: 45, image: 'assets/images/food/drinks/mango-smoothie.jpg', desc: 'Thick blended mango topped with fresh fruit cubes.', recipe: [{ sku: 'INV-PINE', qty: 0.2 }] },
  { id: 'drk-4', name: 'Pancakes with Fresh Fruit', category: 'drinks', price: 90, image: 'assets/images/food/drinks/pancakes-fruit.jpg', desc: 'Fluffy stack with syrup, berries, mango, and pineapple.', recipe: [{ sku: 'INV-PINE', qty: 0.25 }] },
];

function fcRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function fcWrite(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function fcNowStamp() {
  return new Date().toLocaleString('en-GH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function fcSeedDemoData() {
  if (!localStorage.getItem(FC_STORAGE.INVENTORY)) {
    fcWrite(FC_STORAGE.INVENTORY, [
      { sku: 'INV-RICE', name: 'Perfumed Jasmine Rice', unit: 'kg', stock: 18, reorderLevel: 20, dailyBurn: 8.5, unitCost: 28, restockQty: 25, supplier: 'Tema Grain Depot' },
      { sku: 'INV-CHKN', name: 'Fresh Chicken Legs & Breast', unit: 'kg', stock: 12, reorderLevel: 15, dailyBurn: 7.2, unitCost: 54, restockQty: 20, supplier: 'Accra Poultry Co.' },
      { sku: 'INV-TILA', name: 'Whole Fresh Tilapia', unit: 'pcs', stock: 14, reorderLevel: 18, dailyBurn: 9.0, unitCost: 42, restockQty: 25, supplier: 'Volta Lake Catch' },
      { sku: 'INV-GOAT', name: 'Goat Meat Cuts', unit: 'kg', stock: 11, reorderLevel: 10, dailyBurn: 3.4, unitCost: 78, restockQty: 15, supplier: 'Madina Fresh Meats' },
      { sku: 'INV-BEEF', name: 'Prime Beef Cuts', unit: 'kg', stock: 19, reorderLevel: 12, dailyBurn: 4.5, unitCost: 82, restockQty: 15, supplier: 'Madina Fresh Meats' },
      { sku: 'INV-PLNT', name: 'Ripe & Semi-Ripe Plantains', unit: 'kg', stock: 9, reorderLevel: 14, dailyBurn: 5.5, unitCost: 16, restockQty: 20, supplier: 'Makola Market Supply' },
      { sku: 'INV-SHTO', name: 'House Black Shito', unit: 'L', stock: 6.5, reorderLevel: 5, dailyBurn: 1.8, unitCost: 65, restockQty: 10, supplier: 'In-House Prep' },
      { sku: 'INV-GNUT', name: 'Roasted Groundnut Paste', unit: 'kg', stock: 8, reorderLevel: 6, dailyBurn: 2.1, unitCost: 40, restockQty: 12, supplier: 'Tamale Farms Direct' },
      { sku: 'INV-OIL', name: 'Cooking & Frying Oil', unit: 'L', stock: 24, reorderLevel: 15, dailyBurn: 4.2, unitCost: 34, restockQty: 20, supplier: 'Tema Grain Depot' },
      { sku: 'INV-PINE', name: 'Fresh Sweet Pineapples', unit: 'kg', stock: 7.5, reorderLevel: 10, dailyBurn: 4.0, unitCost: 14, restockQty: 15, supplier: 'Nsawam Farms' },
      { sku: 'INV-SOBL', name: 'Dried Hibiscus (Sobolo)', unit: 'kg', stock: 3.2, reorderLevel: 4, dailyBurn: 1.4, unitCost: 48, restockQty: 8, supplier: 'Makola Market Supply' },
    ]);
  }

  if (!localStorage.getItem(FC_STORAGE.ORDERS)) {
    fcWrite(FC_STORAGE.ORDERS, [
      {
        id: 'FC-1043',
        customer: 'Efua Darko',
        customerEmail: 'customer@foodcity.gh',
        type: 'Delivery',
        address: 'Labone Crescent, Accra',
        geoLink: 'https://www.google.com/maps?q=5.5681,-0.1725',
        phone: '+233 24 000 1199',
        payment: 'MTN MoMo',
        paymentRef: 'MOMO-409112',
        paymentStatus: 'Sandbox Pending',
        status: 'Pending Approval',
        customerConfirmed: false,
        customerConfirmedAt: '',
        rider: 'Assigning after approval',
        total: 185,
        items: [{ name: 'Jollof & Grilled Chicken', price: 125, qty: 1 }, { name: 'Fresh Pineapple Juice', price: 35, qty: 1 }],
        createdAt: 'Just now',
        updatedAt: 'Just now',
        updatedBy: 'Customer',
      },
      {
        id: 'FC-1041',
        customer: 'Kwame Mensah',
        customerEmail: 'kwame@example.com',
        type: 'Delivery',
        address: 'Oxford St, Osu, Accra',
        geoLink: 'https://www.google.com/maps?q=5.5571,-0.1818',
        phone: '+233 24 000 1122',
        payment: 'Mobile Money',
        paymentRef: 'MOMO-408810',
        paymentStatus: 'Paid',
        status: 'Out for Delivery',
        customerConfirmed: false,
        customerConfirmedAt: '',
        rider: 'Rider #04 (Yaw)',
        total: 285,
        items: [{ name: 'Jollof & Grilled Chicken', price: 125, qty: 2 }, { name: 'Spiced Sobolo', price: 35, qty: 1 }],
        createdAt: 'Today, 12:05 PM',
        updatedAt: 'Today, 12:30 PM',
        updatedBy: 'Head Chef / POS (staff)',
      },
      {
        id: 'FC-1042',
        customer: 'Table 06 (Dine-In)',
        customerEmail: '',
        type: 'Dine-In',
        address: 'Main Dining Hall',
        geoLink: '',
        phone: '-',
        payment: 'Card / POS',
        paymentRef: 'CARD-408845',
        paymentStatus: 'Paid',
        status: 'Ready',
        customerConfirmed: false,
        customerConfirmedAt: '',
        rider: '-',
        total: 160,
        items: [{ name: 'Banku & Grilled Tilapia', price: 160, qty: 1 }],
        createdAt: 'Today, 12:14 PM',
        updatedAt: 'Today, 12:25 PM',
        updatedBy: 'Head Chef / POS (staff)',
      },
    ]);
  }

  if (!localStorage.getItem(FC_STORAGE.RESERVATIONS)) {
    fcWrite(FC_STORAGE.RESERVATIONS, [
      { id: 'RES-201', name: 'Ama Serwaa', guests: 4, date: '2026-12-26', time: '19:30', zone: 'Terrace', status: 'Confirmed' },
    ]);
  }

  if (!localStorage.getItem(FC_STORAGE.EVENTS)) {
    fcWrite(FC_STORAGE.EVENTS, [
      { id: 'EVT-301', host: 'Accra Tech Summit', guests: 35, packageName: 'Corporate Buffet', date: '2027-01-15', status: 'Pending Quote' },
    ]);
  }
}

/* ---- Order Workflow, Handshake Lock & Counts ---- */
function fcIsPendingOrderStatus(status) {
  return /pending|received/i.test(status || '');
}

function fcGetOrderCounts() {
  const orders = fcRead(FC_STORAGE.ORDERS, []);
  const pending = orders.filter((o) => fcIsPendingOrderStatus(o.status)).length;
  const unpending = orders.length - pending;
  const active = orders.filter((o) => /approved|preparing|ready|rider|delivery/i.test(o.status || '')).length;
  return { total: orders.length, pending, unpending, active };
}

function fcCanMarkCompleted(order) {
  return Boolean(order && order.customerConfirmed === true);
}

function fcIsPaymentSettledForCompletion(order) {
  if (!order) return false;
  const status = String(order.paymentStatus || '').toLowerCase();
  return /paid|collected|approved/.test(status);
}

function fcMarkPaymentCollected(index) {
  const orders = fcRead(FC_STORAGE.ORDERS, []);
  const order = orders[index];
  if (!order) return { ok: false, error: 'Order not found.', orders };

  const actor = fcGetSession();
  order.paymentStatus = 'Collected on Delivery';
  order.paymentCollectedAt = fcNowStamp();
  order.updatedAt = order.paymentCollectedAt;
  order.updatedBy = actor ? `${actor.name} (${actor.role})` : 'Rider / Staff';

  fcWrite(FC_STORAGE.ORDERS, orders);
  return { ok: true, order, orders };
}

function fcSetOrderStatus(index, status) {
  const orders = fcRead(FC_STORAGE.ORDERS, []);
  const order = orders[index];
  if (!order) return { ok: false, error: 'Order not found.', orders };

  // Handshake Lock: Staff/Rider cannot mark Completed until Customer confirms receipt and payment is settled
  if (status === 'Completed') {
    if (!order.customerConfirmed) {
      return {
        ok: false,
        error: 'Waiting for customer to click "I Have Received My Order" before marking Completed.',
        orders,
      };
    }
    if (!fcIsPaymentSettledForCompletion(order)) {
      return {
        ok: false,
        error: 'Confirm/collect payment (including Cash on Delivery) before marking Completed.',
        orders,
      };
    }
  }

  // Delivery-only statuses guard
  if ((status === 'Rider Assigned' || status === 'Out for Delivery') && order.type !== 'Delivery') {
    return {
      ok: false,
      error: 'Rider / Out for Delivery statuses apply to Delivery orders only.',
      orders,
    };
  }

  const actor = fcGetSession();
  order.status = status;
  order.updatedAt = fcNowStamp();
  order.updatedBy = actor ? `${actor.name} (${actor.role})` : 'System';

  if (status === 'Approved' && order.type === 'Delivery' && (!order.rider || /assigning/i.test(order.rider))) {
    order.rider = 'Rider #07 (Kojo)';
  }
  if (status === 'Cancelled' || status === 'Rejected') {
    order.rider = '-';
  }

  fcWrite(FC_STORAGE.ORDERS, orders);
  return { ok: true, order, orders };
}

function fcApproveOrder(index) {
  return fcSetOrderStatus(index, 'Approved');
}

function fcRejectOrder(index) {
  return fcSetOrderStatus(index, 'Rejected');
}

function fcConfirmCustomerReceipt(index) {
  const orders = fcRead(FC_STORAGE.ORDERS, []);
  const order = orders[index];
  if (!order) return { ok: false, error: 'Order not found.', orders };

  const actor = fcGetSession();
  order.customerConfirmed = true;
  order.customerConfirmedAt = fcNowStamp();
  order.customerConfirmedBy = actor ? actor.name : order.customer;
  order.status = 'Completed';
  order.updatedAt = order.customerConfirmedAt;
  order.updatedBy = `${order.customerConfirmedBy} (customer)`;

  fcWrite(FC_STORAGE.ORDERS, orders);
  return { ok: true, order, orders };
}

/* ---- Inventory Deduction & Prediction ---- */
function fcDeductStockForItems(items) {
  const inventory = fcRead(FC_STORAGE.INVENTORY, []);
  items.forEach((orderItem) => {
    const menuMatch = FC_MENU.find((m) => m.name === orderItem.name);
    if (!menuMatch || !menuMatch.recipe) return;
    menuMatch.recipe.forEach((ing) => {
      const invItem = inventory.find((i) => i.sku === ing.sku);
      if (invItem) {
        const nextStock = Number(invItem.stock) - Number(ing.qty) * Number(orderItem.qty || 1);
        invItem.stock = Math.max(0, Number(nextStock.toFixed(2)));
      }
    });
  });
  fcWrite(FC_STORAGE.INVENTORY, inventory);
}

function fcPredictStockHealth(item) {
  const burn = Math.max(0.1, Number(item.dailyBurn || 1));
  const daysLeft = Number(item.stock) / burn;
  if (Number(item.stock) <= Number(item.reorderLevel) || daysLeft <= 2) {
    return { level: 'Critical', badge: 'bg-danger', daysLeft: daysLeft.toFixed(1), action: 'Refill Immediately' };
  }
  if (daysLeft <= 4) {
    return { level: 'Low Stock', badge: 'bg-warning text-dark', daysLeft: daysLeft.toFixed(1), action: 'Plan Restock' };
  }
  return { level: 'Healthy', badge: 'bg-success', daysLeft: daysLeft.toFixed(1), action: 'Sufficient' };
}

/* ---- Cart Helpers ---- */
function fcGetCart() {
  return fcRead(FC_STORAGE.CART, []);
}

function fcAddToCart(name, price) {
  const cart = fcGetCart();
  const existing = cart.find((i) => i.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price: Number(price), qty: 1 });
  fcWrite(FC_STORAGE.CART, cart);
  fcUpdateCartBadges();
}

function fcUpdateCartBadges() {
  const count = fcGetCart().reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = count;
  });
}

function fcFormatGHS(amount) {
  return `GHS ${Number(amount || 0).toFixed(2)}`;
}

/* ---- Global Dark / Light Mode ---- */
function fcGetTheme() {
  return localStorage.getItem(FC_STORAGE.THEME) || 'dark';
}

function fcApplyTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('fc-theme-light', isLight);
  document.body.classList.toggle('fc-theme-dark', !isLight);
  const btn = document.getElementById('fcThemeToggle');
  if (btn) {
    btn.textContent = isLight ? 'Dark' : 'Light';
    btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  }
}

function fcToggleTheme() {
  const next = fcGetTheme() === 'dark' ? 'light' : 'dark';
  localStorage.setItem(FC_STORAGE.THEME, next);
  fcApplyTheme(next);
}

/* ---- Shared Navigation & Role Switcher ---- */
function fcNavHTML(activePage) {
  const session = fcGetSession();
  const role = session ? session.role : (localStorage.getItem(FC_STORAGE.ROLE) || 'customer');
  const theme = fcGetTheme();
  const links = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'menu.html', label: 'Menu', key: 'menu' },
    { href: 'order.html', label: 'Order & Delivery', key: 'order' },
    { href: 'tracking.html', label: 'Track Order', key: 'tracking' },
    { href: 'reservations.html', label: 'Reservations', key: 'reservations' },
    { href: 'events.html', label: 'Events', key: 'events' },
    { href: 'pos.html', label: 'POS / Chef', key: 'pos' },
    { href: 'manager.html', label: 'Manager', key: 'manager' },
  ];

  const items = links
    .map(
      (l) =>
        `<li class="nav-item"><a class="nav-link ${activePage === l.key ? 'active text-warning' : ''}" href="${l.href}">${l.label}</a></li>`
    )
    .join('');

  const authControls = session
    ? `
      <span class="badge bg-secondary text-light small px-2 py-2">
        ${session.name} (${session.role.toUpperCase()})
      </span>
      <button id="fcLogoutBtn" type="button" class="btn btn-outline-danger btn-sm px-2">Logout</button>
    `
    : `<a href="login.html" class="btn btn-outline-warning btn-sm px-3">Sign In</a>`;

  return `
  <nav class="navbar navbar-expand-lg navbar-dark fc-navbar sticky-top">
    <div class="container" style="max-width: var(--fc-container-max);">
      <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
        <img src="assets/images/branding/logo-light.jpg" alt="FOOD CITY RESTAURANT" class="fc-brand-logo" />
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#fcNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="fcNav">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">${items}</ul>
        <div class="d-flex flex-wrap align-items-center gap-2 ms-lg-3 mt-3 mt-lg-0">
          <button id="fcThemeToggle" type="button" class="btn btn-outline-light btn-sm px-2">${theme === 'light' ? 'Dark' : 'Light'}</button>
          <select id="fcRoleSelect" class="form-select form-select-sm bg-dark text-light border-secondary" style="width:auto;" aria-label="Switch Role View">
            <option value="customer" ${role === 'customer' ? 'selected' : ''}>Customer View</option>
            <option value="pos" ${role === 'pos' ? 'selected' : ''}>Staff / Chef View</option>
            <option value="manager" ${role === 'manager' ? 'selected' : ''}>Manager View</option>
          </select>
          ${authControls}
          <a href="order.html" class="btn fc-btn-gold btn-sm px-3">Cart (<span data-cart-count>0</span>)</a>
        </div>
      </div>
    </div>
  </nav>`;
}

function fcBindRoleSwitcher() {
  fcApplyTheme(fcGetTheme());
  const themeBtn = document.getElementById('fcThemeToggle');
  if (themeBtn) themeBtn.addEventListener('click', fcToggleTheme);

  const logoutBtn = document.getElementById('fcLogoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', fcLogout);

  const sel = document.getElementById('fcRoleSelect');
  if (!sel) return;
  sel.addEventListener('change', () => {
    const val = sel.value;
    localStorage.setItem(FC_STORAGE.ROLE, val);
    if (val === 'manager') fcRequestManagerReauth('manager.html');
    else if (val === 'pos') window.location.href = 'pos.html';
    else window.location.href = 'order.html';
  });
}

fcSeedDemoData();
document.addEventListener('DOMContentLoaded', () => {
  fcApplyTheme(fcGetTheme());
  fcUpdateCartBadges();
});

const FC_MGR_UNLOCK_KEY = 'fc_mgr_unlock_once';

function fcRequestManagerReauth(nextPage = 'manager.html') {
  sessionStorage.removeItem(FC_MGR_UNLOCK_KEY);
  window.location.href = `login.html?role=manager&reauth=1&next=${encodeURIComponent(nextPage)}`;
}

function fcConsumeManagerUnlock() {
  const ok = sessionStorage.getItem(FC_MGR_UNLOCK_KEY) === '1';
  sessionStorage.removeItem(FC_MGR_UNLOCK_KEY);
  return ok;
}

/* ==========================================================================
   FOOD CITY RESTAURANT — Role Authentication (Customer / Staff / Single Manager)
   Phase 1 localStorage auth — swaps cleanly to Django Auth in Phase 2
   ========================================================================== */

const FC_AUTH_KEYS = {
  USERS: 'fc_users',
  SESSION: 'fc_session',
};

function fcSeedAuth() {
  const users = fcRead(FC_AUTH_KEYS.USERS, []);
  const hasManager = users.some((u) => u.role === 'manager');
  if (!hasManager) {
    users.push({
      id: 'MGR-001',
      name: 'Restaurant Manager',
      email: 'manager@foodcity.gh',
      phone: '+233 24 000 0001',
      password: 'Admin@2026',
      role: 'manager',
    });
  }
  const hasStaff = users.some((u) => u.role === 'staff');
  if (!hasStaff) {
    users.push({
      id: 'STF-001',
      name: 'Head Chef / POS',
      email: 'staff@foodcity.gh',
      phone: '+233 24 000 0002',
      password: 'Staff@2026',
      role: 'staff',
    });
  }
  fcWrite(FC_AUTH_KEYS.USERS, users);
}

function fcGetSession() {
  return fcRead(FC_AUTH_KEYS.SESSION, null);
}

function fcLogout() {
  localStorage.removeItem(FC_AUTH_KEYS.SESSION);
  window.location.href = 'index.html';
}

function fcLogin(email, password, requiredRole) {
  fcSeedAuth();
  const users = fcRead(FC_AUTH_KEYS.USERS, []);
  const match = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );
  if (!match) return { ok: false, error: 'Invalid email or password.' };
  if (requiredRole && match.role !== requiredRole) {
    return { ok: false, error: `This account does not have ${requiredRole} access.` };
  }
  fcWrite(FC_AUTH_KEYS.SESSION, {
    id: match.id,
    name: match.name,
    email: match.email,
    phone: match.phone || '',
    role: match.role,
  });
  return { ok: true, user: match };
}

function fcRegister({ name, email, phone, password, role }) {
  fcSeedAuth();
  if (role === 'manager') {
    return { ok: false, error: 'Manager account creation is disabled. Only one owner account is allowed.' };
  }
  const users = fcRead(FC_AUTH_KEYS.USERS, []);
  const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (exists) return { ok: false, error: 'An account with this email already exists.' };

  const newUser = {
    id: `${role === 'staff' ? 'STF' : 'CUS'}-${Math.floor(100 + Math.random() * 899)}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    password,
    role,
  };
  users.push(newUser);
  fcWrite(FC_AUTH_KEYS.USERS, users);
  fcWrite(FC_AUTH_KEYS.SESSION, {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone,
    role: newUser.role,
  });
  return { ok: true, user: newUser };
}

function fcRequireRole(requiredRole) {
  const session = fcGetSession();
  if (!session || session.role !== requiredRole) {
    const next = encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
    window.location.href = `login.html?role=${requiredRole}&next=${next}`;
    return false;
  }
  return true;
}

fcSeedAuth();

const FC_OPS_KEY = 'fc_ops_settings';

function fcGetOpsSettings() {
  return fcRead(FC_OPS_KEY, {
    staffOnDuty: true,
    holidayMode: false,
    holidayNote: 'Kitchen & delivery riders are currently off duty. Please check back later.',
  });
}

function fcSetOpsSettings(next) {
  const current = fcGetOpsSettings();
  fcWrite(FC_OPS_KEY, { ...current, ...next });
}

function fcCanCustomerOrder() {
  const ops = fcGetOpsSettings();
  return Boolean(ops.staffOnDuty && !ops.holidayMode);
}

function fcRequireAnyLogin() {
  const session = fcGetSession();
  if (!session) {
    const page = window.location.pathname.split('/').pop() || 'menu.html';
    const safeNext = page === 'login.html' ? 'menu.html' : page;
    window.location.href = `login.html?role=customer&next=${encodeURIComponent(safeNext)}`;
    return false;
  }
  return true;
}