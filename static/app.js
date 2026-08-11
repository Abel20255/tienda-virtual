const phones = [
  {
    id: 1,
    brand: "Samsung",
    model: "Galaxy A56 5G",
    price: 820,
    storage: "256 GB",
    ram: "8 GB",
    network: "5G",
    color: "Azul oscuro",
    screen: "6.7\" Super AMOLED FHD+ 120 Hz",
    processor: "Exynos de última generación",
    rearCamera: "50 MP + ultra gran angular + macro",
    frontCamera: "12 MP",
    battery: "5000 mAh",
    charging: "Carga rápida 45W",
    operatingSystem: "Android 16",
    security: "Lector de huella en pantalla y desbloqueo facial",
    connectivity: "Wi‑Fi 6, Bluetooth 5.3, NFC, USB‑C",
    sim: "Dual SIM",
    warranty: "12 meses de garantía por tienda",
    emoji: "📱",
    featured: true,
    description: "Pantalla AMOLED, batería duradera y cámara principal de alta resolución."
  },
  {
    id: 2,
    brand: "Apple",
    model: "iPhone 15",
    price: 1290,
    storage: "256 GB",
    ram: "6 GB",
    network: "5G",
    color: "Negro",
    screen: "6.1\" Super Retina XDR OLED",
    processor: "Apple A16 Bionic",
    rearCamera: "48 MP + ultra gran angular 12 MP",
    frontCamera: "12 MP TrueDepth",
    battery: "Hasta 20 horas de reproducción de video",
    charging: "Carga rápida por USB‑C y MagSafe",
    operatingSystem: "iOS 18",
    security: "Face ID",
    connectivity: "5G, Wi‑Fi 6, Bluetooth 5.3, NFC, USB‑C",
    sim: "eSIM + nano SIM",
    warranty: "12 meses de garantía por tienda",
    emoji: "📲",
    featured: true,
    description: "Rendimiento fluido, excelente video y ecosistema sólido."
  },
  {
    id: 3,
    brand: "Xiaomi",
    model: "Redmi Note 14 Pro",
    price: 540,
    storage: "256 GB",
    ram: "8 GB",
    network: "5G",
    color: "Lavanda",
    screen: "6.67\" AMOLED 120 Hz",
    processor: "MediaTek Dimensity",
    rearCamera: "200 MP + sensores auxiliares",
    frontCamera: "16 MP",
    battery: "5110 mAh",
    charging: "Carga turbo 67W",
    operatingSystem: "Android 15 con HyperOS",
    security: "Huella lateral y desbloqueo facial",
    connectivity: "5G, Wi‑Fi 6, Bluetooth 5.2, NFC, USB‑C",
    sim: "Dual SIM",
    warranty: "12 meses de garantía por tienda",
    emoji: "📱",
    featured: false,
    description: "Balance entre precio, potencia y carga rápida."
  },
  {
    id: 4,
    brand: "Motorola",
    model: "Edge 60 Fusion",
    price: 690,
    storage: "256 GB",
    ram: "8 GB",
    network: "5G",
    color: "Verde azulado",
    screen: "6.7\" pOLED 120 Hz",
    processor: "MediaTek Dimensity",
    rearCamera: "50 MP con OIS + ultra gran angular",
    frontCamera: "32 MP",
    battery: "5000 mAh",
    charging: "Carga rápida 68W",
    operatingSystem: "Android 15",
    security: "Huella en pantalla",
    connectivity: "5G, Wi‑Fi 6E, Bluetooth 5.4, NFC, USB‑C",
    sim: "Dual SIM",
    warranty: "12 meses de garantía por tienda",
    emoji: "📱",
    featured: true,
    description: "Diseño delgado, Android limpio y buena autonomía."
  },
  {
    id: 5,
    brand: "Honor",
    model: "Magic 7 Lite",
    price: 610,
    storage: "256 GB",
    ram: "8 GB",
    network: "5G",
    color: "Titanio",
    screen: "6.78\" AMOLED 120 Hz",
    processor: "Snapdragon serie 6",
    rearCamera: "108 MP + sensor de profundidad",
    frontCamera: "16 MP",
    battery: "6600 mAh",
    charging: "Carga rápida 66W",
    operatingSystem: "Android 15 con MagicOS",
    security: "Huella en pantalla",
    connectivity: "5G, Wi‑Fi 5, Bluetooth 5.1, NFC, USB‑C",
    sim: "Dual SIM",
    warranty: "12 meses de garantía por tienda",
    emoji: "📱",
    featured: false,
    description: "Pantalla amplia y batería optimizada para uso intensivo."
  },
  {
    id: 6,
    brand: "Samsung",
    model: "Galaxy S25",
    price: 1450,
    storage: "512 GB",
    ram: "12 GB",
    network: "5G",
    color: "Gris titanio",
    screen: "6.8\" Dynamic AMOLED 2X QHD+ 120 Hz",
    processor: "Snapdragon serie 8",
    rearCamera: "Sistema múltiple de alta gama con zoom óptico",
    frontCamera: "12 MP",
    battery: "5000 mAh",
    charging: "Carga rápida 45W e inalámbrica",
    operatingSystem: "Android 16",
    security: "Huella ultrasónica y desbloqueo facial",
    connectivity: "5G, Wi‑Fi 7, Bluetooth 5.4, NFC, USB‑C",
    sim: "Dual SIM + eSIM",
    warranty: "12 meses de garantía por tienda",
    emoji: "📲",
    featured: false,
    description: "Gama alta con enfoque en fotografía, IA y rendimiento."
  }
];

const accessories = [
  {
    id: 101,
    category: "Audífonos",
    name: "Audífonos inalámbricos Pulse Air",
    price: 79,
    emoji: "🎧",
    description: "Conexión Bluetooth, cancelación pasiva y estuche compacto."
  },
  {
    id: 102,
    category: "Cargadores",
    name: "Cargador rápido USB-C 45W",
    price: 35,
    emoji: "🔌",
    description: "Compatibilidad con carga rápida para múltiples marcas."
  },
  {
    id: 103,
    category: "Carcasas",
    name: "Carcasa antigolpes transparente",
    price: 18,
    emoji: "🛡️",
    description: "Protección reforzada con bordes elevados para cámara y pantalla."
  },
  {
    id: 104,
    category: "Soportes",
    name: "Soporte magnético para auto",
    price: 22,
    emoji: "🚗",
    description: "Sujeción estable y rotación libre para navegación."
  },
  {
    id: 105,
    category: "Cables",
    name: "Cable trenzado USB-C a USB-C",
    price: 14,
    emoji: "🔋",
    description: "Resistente al desgaste y apto para carga y datos."
  },
  {
    id: 106,
    category: "Power Bank",
    name: "Batería externa 20,000 mAh",
    price: 58,
    emoji: "🔋",
    description: "Dos puertos de salida y capacidad para varias recargas."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "promocion") {
    renderPromotionPage();
  }

  if (page === "catalogo") {
    renderCatalogPage();
  }

  if (page === "accesorios") {
    renderAccessoriesPage();
  }

  if (page === "detalle") {
    renderDetailPage();
  }
});

function renderPromotionPage() {
  const dateNode = document.querySelector("#promo-date");
  const grid = document.querySelector("#promotion-grid");
  const today = new Date();

  if (dateNode) {
    dateNode.textContent = today.toLocaleDateString("es-PE", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  const promotions = phones.filter((phone) => phone.featured);
  grid.innerHTML = promotions.map(renderPromotionCard).join("");
}

function renderCatalogPage() {
  const brandFilter = document.querySelector("#brand-filter");
  const priceFilter = document.querySelector("#price-filter");
  const priceValue = document.querySelector("#price-filter-value");
  const searchFilter = document.querySelector("#search-filter");
  const resetButton = document.querySelector("#reset-catalog-filters");
  const grid = document.querySelector("#catalog-grid");
  const count = document.querySelector("#catalog-count");

  populateSelect(brandFilter, uniqueValues(phones, "brand"));

  const render = () => {
    const selectedBrand = brandFilter.value;
    const selectedPrice = Number(priceFilter.value);
    const searchText = searchFilter.value.trim().toLowerCase();

    priceValue.textContent = `$${selectedPrice}`;

    const filtered = phones.filter((phone) => {
      const matchesBrand = !selectedBrand || phone.brand === selectedBrand;
      const matchesPrice = phone.price <= selectedPrice;
      const matchesSearch =
        !searchText ||
        `${phone.brand} ${phone.model} ${phone.storage} ${phone.network} ${phone.description}`
          .toLowerCase()
          .includes(searchText);

      return matchesBrand && matchesPrice && matchesSearch;
    });

    count.textContent = `${filtered.length} resultado${filtered.length === 1 ? "" : "s"}`;
    grid.innerHTML = filtered.length
      ? filtered.map(renderCatalogCard).join("")
      : renderEmptyState("No hay celulares que coincidan con los filtros seleccionados.");
  };

  [brandFilter, priceFilter, searchFilter].forEach((element) => {
    element.addEventListener("input", render);
  });

  resetButton.addEventListener("click", () => {
    brandFilter.value = "";
    priceFilter.value = "1500";
    searchFilter.value = "";
    render();
  });

  render();
}

function renderAccessoriesPage() {
  const categoryFilter = document.querySelector("#accessory-category-filter");
  const priceFilter = document.querySelector("#accessory-price-filter");
  const priceValue = document.querySelector("#accessory-price-value");
  const searchFilter = document.querySelector("#accessory-search-filter");
  const resetButton = document.querySelector("#reset-accessory-filters");
  const grid = document.querySelector("#accessory-grid");
  const count = document.querySelector("#accessory-count");

  populateSelect(categoryFilter, uniqueValues(accessories, "category"));

  const render = () => {
    const selectedCategory = categoryFilter.value;
    const selectedPrice = Number(priceFilter.value);
    const searchText = searchFilter.value.trim().toLowerCase();

    priceValue.textContent = `$${selectedPrice}`;

    const filtered = accessories.filter((item) => {
      const matchesCategory = !selectedCategory || item.category === selectedCategory;
      const matchesPrice = item.price <= selectedPrice;
      const matchesSearch =
        !searchText ||
        `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(searchText);

      return matchesCategory && matchesPrice && matchesSearch;
    });

    count.textContent = `${filtered.length} resultado${filtered.length === 1 ? "" : "s"}`;
    grid.innerHTML = filtered.length
      ? filtered.map(renderAccessoryCard).join("")
      : renderEmptyState("No hay accesorios que coincidan con los filtros seleccionados.");
  };

  [categoryFilter, priceFilter, searchFilter].forEach((element) => {
    element.addEventListener("input", render);
  });

  resetButton.addEventListener("click", () => {
    categoryFilter.value = "";
    priceFilter.value = "150";
    searchFilter.value = "";
    render();
  });

  render();
}

function populateSelect(select, values) {
  const options = values
    .map((value) => `<option value="${value}">${value}</option>`)
    .join("");
  select.insertAdjacentHTML("beforeend", options);
}

function uniqueValues(items, key) {
  return [...new Set(items.map((item) => item[key]))].sort((a, b) => a.localeCompare(b));
}

function renderPromotionCard(phone) {
  const discountedPrice = (phone.price * 0.9).toFixed(2);

  return `
    <article class="product-card">
      <div class="product-image">${phone.emoji}</div>
      <div class="product-body">
        <span class="tag">${phone.brand}</span>
        <h3>${phone.model}</h3>
        <p class="product-meta">${phone.storage} · ${phone.network}</p>
        <div class="price-row">
          <span class="price-current">$${discountedPrice}</span>
          <span class="price-old">$${phone.price.toFixed(2)}</span>
          <span class="discount-badge">-10%</span>
        </div>
        <p class="product-description">${phone.description}</p>
        <div class="card-actions">
          <a class="button primary" href="/detalle?tipo=celular&id=${phone.id}">Detalles</a>
        </div>
      </div>
    </article>
  `;
}

function renderCatalogCard(phone) {
  return `
    <article class="product-card">
      <div class="product-image">${phone.emoji}</div>
      <div class="product-body">
        <span class="tag">${phone.brand}</span>
        <h3>${phone.model}</h3>
        <p class="product-meta">${phone.storage} · ${phone.network}</p>
        <div class="price-row">
          <span class="price-current">$${phone.price.toFixed(2)}</span>
        </div>
        <p class="product-description">${phone.description}</p>
        <div class="card-actions">
          <a class="button primary" href="/detalle?tipo=celular&id=${phone.id}">Detalles</a>
        </div>
      </div>
    </article>
  `;
}

function renderAccessoryCard(item) {
  return `
    <article class="product-card">
      <div class="product-image">${item.emoji}</div>
      <div class="product-body">
        <span class="tag">${item.category}</span>
        <h3>${item.name}</h3>
        <div class="price-row">
          <span class="price-current">$${item.price.toFixed(2)}</span>
        </div>
        <p class="product-description">${item.description}</p>
        <div class="card-actions">
          <a class="button primary" href="/detalle?tipo=accesorio&id=${item.id}">Detalles</a>
        </div>
      </div>
    </article>
  `;
}

function renderEmptyState(message) {
  return `<div class="empty-state">${message}</div>`;
}

function renderDetailPage() {
  const container = document.querySelector("#detail-view");
  const params = new URLSearchParams(window.location.search);
  const type = params.get("tipo");
  const id = Number(params.get("id"));
  const whatsappNumber = "51961812583";

  let item = null;
  let isPhone = false;

  if (type === "celular") {
    item = phones.find((phone) => phone.id === id);
    isPhone = true;
  }

  if (type === "accesorio") {
    item = accessories.find((accessory) => accessory.id === id);
  }

  if (!item) {
    container.innerHTML = renderEmptyState("No se encontró el producto solicitado.");
    return;
  }

  const title = isPhone ? `${item.brand} ${item.model}` : item.name;
  const subtitle = isPhone
    ? `${item.storage} · ${item.network}`
    : item.category;
  const message = encodeURIComponent(
    `Hola, quiero información sobre ${title}. ¿Sigue disponible?`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
  const backUrl = isPhone ? "/catalogo" : "/accesorios";
  const promoBlock = isPhone
    ? `
      <div class="detail-extra">
        <span class="discount-badge">Promoción disponible: -10% en productos seleccionados</span>
      </div>
    `
    : "";
  const specsBlock = isPhone
    ? `
      <section class="specs-section">
        <h2>Características del celular</h2>
        <div class="specs-grid">
          ${renderSpec("Marca", item.brand)}
          ${renderSpec("Modelo", item.model)}
          ${renderSpec("Color", item.color)}
          ${renderSpec("Pantalla", item.screen)}
          ${renderSpec("Procesador", item.processor)}
          ${renderSpec("Memoria RAM", item.ram)}
          ${renderSpec("Almacenamiento", item.storage)}
          ${renderSpec("Cámara trasera", item.rearCamera)}
          ${renderSpec("Cámara frontal", item.frontCamera)}
          ${renderSpec("Batería", item.battery)}
          ${renderSpec("Carga", item.charging)}
          ${renderSpec("Sistema operativo", item.operatingSystem)}
          ${renderSpec("Red", item.network)}
          ${renderSpec("Conectividad", item.connectivity)}
          ${renderSpec("Seguridad", item.security)}
          ${renderSpec("SIM", item.sim)}
          ${renderSpec("Garantía", item.warranty)}
        </div>
      </section>
    `
    : "";

  container.innerHTML = `
    <article class="detail-card">
      <div class="detail-image">${item.emoji}</div>
      <div class="detail-body">
        <span class="tag">${isPhone ? item.brand : item.category}</span>
        <h1>${title}</h1>
        <p class="product-meta">${subtitle}</p>
        <div class="price-row">
          <span class="price-current">$${item.price.toFixed(2)}</span>
        </div>
        <p class="product-description">${item.description}</p>
        ${promoBlock}
        <div class="tag-row">
          ${isPhone ? `<span class="tag">${item.storage}</span><span class="tag">${item.network}</span>` : `<span class="tag">${item.category}</span>`}
        </div>
        ${specsBlock}
        <div class="detail-actions">
          <a class="button secondary" href="${backUrl}">Volver</a>
          <a class="button primary" href="${whatsappUrl}" target="_blank" rel="noreferrer">Contactar por WhatsApp</a>
        </div>
      </div>
    </article>
  `;
}

function renderSpec(label, value) {
  return `
    <div class="spec-card">
      <span class="spec-label">${label}</span>
      <strong class="spec-value">${value}</strong>
    </div>
  `;
}
