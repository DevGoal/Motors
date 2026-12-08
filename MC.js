// Remplace ce texte par le numéro WhatsApp Motors CI au format international,
// chiffres uniquement, sans « + », espaces ni tirets. Exemple : 2250700000000.
const WHATSAPP_NUMBER = "+2250566977335";

// Tableau unique du catalogue : chaque produit ne comporte qu'une image.
// Les prix existants ont été convertis de l'ancienne maquette EUR en FCFA et arrondis.
const PRODUCTS = [
  {
    name: "Disque de frein carbone-céramique 380 mm",
    brand: "Motors CI Performance",
    reference: "MCI-FRE-001",
    category: "Freinage",
    price: 124000,
    image: "https://images.pexels.com/photos/3642618/pexels-photo-3642618.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Plaquettes de frein sport métal fritté",
    brand: "Motors CI Performance",
    reference: "MCI-FRE-002",
    category: "Freinage",
    price: 39000,
    image: "https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Piston forgé 83 mm — kit complet",
    brand: "MAHLE Performance",
    reference: "MCI-MOT-003",
    category: "Moteur",
    price: 85000,
    image: "https://images.pexels.com/photos/190539/pexels-photo-190539.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Turbo compresseur GT35 à roulement à billes",
    brand: "Garrett",
    reference: "MCI-MOT-004",
    category: "Moteur",
    price: 491000,
    image: "https://images.pexels.com/photos/14277598/pexels-photo-14277598.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Amortisseur réglable 16 positions",
    brand: "Öhlins",
    reference: "MCI-SUS-005",
    category: "Suspension",
    price: 144000,
    image: "https://images.pexels.com/photos/14136805/pexels-photo-14136805.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Kit embrayage renforcé avec volant moteur",
    brand: "SACHS",
    reference: "MCI-TRA-006",
    category: "Transmission",
    price: 216000,
    image: "https://images.pexels.com/photos/28721763/pexels-photo-28721763.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Batterie lithium 70 Ah démarrage",
    brand: "Motors CI Énergie",
    reference: "MCI-ELE-007",
    category: "Électrique",
    price: 131000,
    image: "https://images.pexels.com/photos/4374843/pexels-photo-4374843.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Bougies iridium laser — lot de quatre",
    brand: "NGK",
    reference: "MCI-MOT-008",
    category: "Moteur",
    price: 30000,
    image: "https://images.pexels.com/photos/13302056/pexels-photo-13302056.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Filtre à air sport carbone",
    brand: "Motors CI Air",
    reference: "MCI-FIL-009",
    category: "Filtration",
    price: 52000,
    image: "https://images.pexels.com/photos/11074558/pexels-photo-11074558.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Phare LED Matrix adaptatif",
    brand: "Motors CI Vision",
    reference: "MCI-ELE-010",
    category: "Électrique",
    price: 190000,
    image: "https://images.pexels.com/photos/15469365/pexels-photo-15469365.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Radiateur aluminium grande capacité",
    brand: "Motors CI Cooling",
    reference: "MCI-MOT-011",
    category: "Moteur",
    price: 117000,
    image: "https://images.pexels.com/photos/18674776/pexels-photo-18674776.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Ligne d’échappement inox cat-back",
    brand: "Motors CI Performance",
    reference: "MCI-ECH-012",
    category: "Moteur",
    price: 295000,
    image: "https://images.pexels.com/photos/30674492/pexels-photo-30674492.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Rotule de direction renforcée",
    brand: "MOOG",
    reference: "MCI-SUS-013",
    category: "Suspension",
    price: 45000,
    image: "https://images.pexels.com/photos/14136805/pexels-photo-14136805.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Volant moteur allégé en acier",
    brand: "SACHS",
    reference: "MCI-TRA-014",
    category: "Transmission",
    price: 170000,
    image: "https://images.pexels.com/photos/28721763/pexels-photo-28721763.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Filtre à huile performance magnétique",
    brand: "Motors CI Air",
    reference: "MCI-FIL-015",
    category: "Filtration",
    price: 16000,
    image: "https://images.pexels.com/photos/11074558/pexels-photo-11074558.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  },
  {
    name: "Alternateur haute performance 180 A",
    brand: "Motors CI Énergie",
    reference: "MCI-ELE-016",
    category: "Électrique",
    price: 157000,
    image: "https://images.pexels.com/photos/4374843/pexels-photo-4374843.jpeg?auto=compress&cs=tinysrgb&w=1000&h=760&fit=crop"
  }
];

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const brandFilter = document.getElementById("brand-filter");
const resetButton = document.getElementById("reset-filters");
const emptyState = document.getElementById("empty-state");
const configNotice = document.getElementById("config-notice");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function normalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr-CI")
    .trim();
}

function formatPrice(price) {
  if (price === null || price === undefined || price === "") return "Prix sur demande";
  const amount = Number(price);
  if (!Number.isFinite(amount)) return "Prix sur demande";
  return `${new Intl.NumberFormat("fr-CI", { maximumFractionDigits: 0 }).format(amount)} FCFA`;
}

function appendFilterOptions(select, values) {
  [...new Set(values)]
    .sort((first, second) => first.localeCompare(second, "fr-CI"))
    .forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.append(option);
    });
}

function initializeFilters() {
  appendFilterOptions(categoryFilter, PRODUCTS.map((product) => product.category));
  appendFilterOptions(brandFilter, PRODUCTS.map((product) => product.brand));
}

function imageMarkup(product) {
  if (!product.image) {
    return '<div class="image-placeholder" role="img" aria-label="Image de la pièce non disponible"><span>Image indisponible</span></div>';
  }
  return `<img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" decoding="async">`;
}

function productCardMarkup(product) {
  return `
    <article class="product-card">
      <div class="product-media">
        ${imageMarkup(product)}
        <span class="product-category">${escapeHTML(product.category)}</span>
      </div>
      <div class="product-body">
        <p class="product-brand">${escapeHTML(product.brand)}</p>
        <h3>${escapeHTML(product.name)}</h3>
        <p class="product-reference">Référence <span>${escapeHTML(product.reference)}</span></p>
        <div class="product-footer">
          <p class="product-price">${formatPrice(product.price)}</p>
          <button class="order-button" type="button" data-reference="${escapeHTML(product.reference)}">
            <span>Commander sur WhatsApp</span><span class="order-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function getFilteredProducts() {
  const query = normalize(searchInput.value);
  const selectedCategory = categoryFilter.value;
  const selectedBrand = brandFilter.value;

  return PRODUCTS.filter((product) => {
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesBrand = !selectedBrand || product.brand === selectedBrand;
    const searchableText = normalize(`${product.name} ${product.brand} ${product.reference} ${product.category}`);
    const matchesSearch = !query || searchableText.includes(query);
    return matchesCategory && matchesBrand && matchesSearch;
  });
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  productGrid.innerHTML = filteredProducts.map(productCardMarkup).join("");
  emptyState.hidden = filteredProducts.length !== 0;
}

function setConfigMessage(message) {
  configNotice.textContent = message;
  configNotice.hidden = false;
  configNotice.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function openWhatsAppOrder(product) {
  const phoneNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (/X/i.test(WHATSAPP_NUMBER) || phoneNumber.length < 10 || phoneNumber.length > 15) {
    setConfigMessage("Pour activer les commandes, renseignez WHATSAPP_NUMBER au début de script.js avec le numéro Motors CI au format international, sans « + » ni espaces.");
    return;
  }

  configNotice.hidden = true;
  const message = [
    "Bonjour Motors CI, je souhaite commander cette pièce :",
    `Nom : ${product.name}`,
    `Marque : ${product.brand}`,
    `Référence : ${product.reference}`
  ].join("\n");
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
brandFilter.addEventListener("change", renderProducts);

document.getElementById("filters").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts();
});

document.getElementById("filters").addEventListener("reset", () => {
  window.setTimeout(renderProducts, 0);
});

resetButton.addEventListener("click", () => {
  configNotice.hidden = true;
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-reference]");
  if (!button) return;
  const product = PRODUCTS.find((item) => item.reference === button.dataset.reference);
  if (product) openWhatsAppOrder(product);
});

productGrid.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.classList.contains("product-image")) return;
  const placeholder = document.createElement("div");
  placeholder.className = "image-placeholder";
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute("aria-label", "Image de la pièce non disponible");
  const label = document.createElement("span");
  label.textContent = "Image indisponible";
  placeholder.append(label);
  image.replaceWith(placeholder);
}, true);

initializeFilters();
renderProducts();