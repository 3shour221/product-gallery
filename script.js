const products = [
  { id: 1, name: "Wireless Mouse", category: "Accessories", price: 12.99, description: "Compact 2.4GHz wireless mouse with quiet, precise clicks.", mark: "WM" },
  { id: 2, name: "Mechanical Keyboard", category: "Accessories", price: 49.99, description: "Hot-swappable mechanical keyboard with tactile switches.", mark: "MK" },
  { id: 3, name: '27" Monitor', category: "Displays", price: 189, description: "QHD IPS display with a smooth 75Hz refresh rate.", mark: "27" },
  { id: 4, name: "USB-C Hub", category: "Accessories", price: 24.5, description: "Seven ports including HDMI, USB-A, and an SD card reader.", mark: "7×" },
  { id: 5, name: "Noise-Cancelling Headphones", category: "Audio", price: 89.99, description: "Over-ear headphones with a 30-hour battery life.", mark: "NC" },
  { id: 6, name: "Portable SSD 1TB", category: "Storage", price: 74, description: "Pocket-sized USB-C storage with up to 1050MB/s reads.", mark: "1T" },
  { id: 7, name: "Webcam 1080p", category: "Accessories", price: 34.99, description: "Full HD webcam with a built-in privacy shutter.", mark: "HD" },
  { id: 8, name: "Laptop Stand", category: "Accessories", price: 19.99, description: "Adjustable aluminum stand that folds flat for travel.", mark: "LS" },
  { id: 9, name: "LED Desk Lamp", category: "Home Office", price: 22, description: "Dimmable task light with a convenient USB charging port.", mark: "LED" },
];

const searchInput = document.getElementById("search-input");
const categoryFilters = document.getElementById("category-filters");
const grid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const resultCount = document.getElementById("result-count");
const clearFiltersButton = document.getElementById("clear-filters");
const emptyAction = emptyState.querySelector(".empty-action");

let activeCategory = "All";

function createCategoryFilters() {
  const categories = ["All", ...new Set(products.map((product) => product.category))];

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chip${category === "All" ? " active" : ""}`;
    button.dataset.category = category;
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === "All"));
    categoryFilters.appendChild(button);
  });
}

function createProductCard(product, index) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.style.setProperty("--card-order", index);

  const cardTop = document.createElement("div");
  cardTop.className = "card-top";

  const productMark = document.createElement("span");
  productMark.className = "product-mark";
  productMark.setAttribute("aria-hidden", "true");
  productMark.textContent = product.mark;

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;
  cardTop.append(productMark, category);

  const name = document.createElement("h2");
  name.className = "product-name";
  name.textContent = product.name;

  const description = document.createElement("p");
  description.className = "product-desc";
  description.textContent = product.description;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(product.price);

  card.append(cardTop, name, description, price);
  return card;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const searchableText = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase();
    return matchesCategory && searchableText.includes(query);
  });

  grid.replaceChildren(...filteredProducts.map(createProductCard));
  grid.hidden = filteredProducts.length === 0;
  emptyState.hidden = filteredProducts.length !== 0;

  const hasFilters = query !== "" || activeCategory !== "All";
  clearFiltersButton.hidden = !hasFilters;
  resultCount.textContent = `${filteredProducts.length} ${filteredProducts.length === 1 ? "item" : "items"}`;
}

function setActiveCategory(category) {
  activeCategory = category;
  categoryFilters.querySelectorAll(".chip").forEach((chip) => {
    const isActive = chip.dataset.category === category;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
}

function clearFilters() {
  searchInput.value = "";
  setActiveCategory("All");
  renderProducts();
  searchInput.focus();
}

searchInput.addEventListener("input", renderProducts);

categoryFilters.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;

  setActiveCategory(chip.dataset.category);
  renderProducts();
});

clearFiltersButton.addEventListener("click", clearFilters);
emptyAction.addEventListener("click", clearFilters);

createCategoryFilters();
renderProducts();
