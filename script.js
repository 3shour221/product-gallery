const searchInput = document.getElementById("search-input");
const categoryFilters = document.getElementById("category-filters");
const grid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const resultCount = document.getElementById("result-count");

let activeCategory = "All";
let debounceTimer = null;

// Fetch products from the PHP API, filtered by current search + category
async function fetchProducts() {
  const params = new URLSearchParams({
    search: searchInput.value.trim(),
    category: activeCategory,
  });

  try {
    const response = await fetch(`api/products.php?${params.toString()}`);
    if (!response.ok) throw new Error("Network response was not ok");
    const products = await response.json();
    renderProducts(products);
  } catch (err) {
    console.error("Failed to fetch products:", err);
    resultCount.textContent = "Something went wrong loading products.";
  }
}

function renderProducts(products) {
  grid.innerHTML = "";
  emptyState.hidden = products.length !== 0;

  resultCount.textContent =
    products.length === 0
      ? ""
      : `${products.length} product${products.length === 1 ? "" : "s"} found`;

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    // Build with textContent for user-controlled data — avoids injecting raw HTML
    const emojiDiv = document.createElement("div");
    emojiDiv.className = "product-emoji";
    emojiDiv.textContent = product.emoji;

    const categoryP = document.createElement("p");
    categoryP.className = "product-category";
    categoryP.textContent = product.category;

    const nameH2 = document.createElement("h2");
    nameH2.className = "product-name";
    nameH2.textContent = product.name;

    const descP = document.createElement("p");
    descP.className = "product-desc";
    descP.textContent = product.description;

    const priceP = document.createElement("p");
    priceP.className = "product-price";
    priceP.textContent = `$${Number(product.price).toFixed(2)}`;

    card.append(emojiDiv, categoryP, nameH2, descP, priceP);
    grid.appendChild(card);
  });
}

// Debounced search-as-you-type
searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(fetchProducts, 250);
});

// Category chip filtering
categoryFilters.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;

  categoryFilters.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  chip.classList.add("active");
  activeCategory = chip.dataset.category;

  fetchProducts();
});
