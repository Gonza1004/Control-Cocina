const STORAGE_KEY = "controlCocina:v1";
const CATEGORY_LABELS = {
  alacena: "Alacena",
  heladera: "Heladera",
  "frutas-verduras": "Frutas y verduras"
};

const DEFAULT_PRODUCTS = {
  alacena: ["Harina", "Arroz", "Fideos", "Polenta", "Azucar", "Sal", "Aceite", "Yerba", "Cafe", "Conservas"],
  heladera: ["Leche", "Dulce de leche", "Huevos", "Mayonesa", "Ketchup", "Mostaza", "Manteca", "Queso", "Yogur"],
  "frutas-verduras": ["Papa", "Cebolla", "Tomate", "Zanahoria", "Lechuga", "Morron", "Manzana", "Banana", "Naranja"]
};

const NUTRITION_LIBRARY = {
  harina: { nombre: "Harina", categoria: "alacena", calorias: 364, porcion: "100 g", consejo: "Sirve como base para masas, panqueques y preparaciones al horno.", recetas: [{ titulo: "Panqueques rapidos", detalle: "Harina, huevo y leche para una comida simple o desayuno." }, { titulo: "Pancitos caseros", detalle: "Con aceite y sal para resolver meriendas o acompanar comidas." }, { titulo: "Tortilla al horno", detalle: "Con queso y huevo para una opcion rendidora." }] },
  arroz: { nombre: "Arroz", categoria: "alacena", calorias: 130, porcion: "100 g cocido", consejo: "Muy util para comidas completas si lo sumas con verduras o huevo.", recetas: [{ titulo: "Arroz salteado", detalle: "Con huevo, zanahoria y cebolla en una sola sarten." }, { titulo: "Arroz cremoso", detalle: "Con queso o manteca para una cena facil." }, { titulo: "Ensalada de arroz", detalle: "Frio, con tomate y huevo duro." }] },
  fideos: { nombre: "Fideos", categoria: "alacena", calorias: 157, porcion: "100 g cocido", consejo: "Quedan muy bien con salsas simples y un extra de queso.", recetas: [{ titulo: "Fideos con manteca", detalle: "Version rapida para un almuerzo sin vueltas." }, { titulo: "Pasta con tomate", detalle: "Con cebolla y tomate para una salsa casera simple." }, { titulo: "Fideos gratinados", detalle: "Con huevo y queso para darles otra vida." }] },
  polenta: { nombre: "Polenta", categoria: "alacena", calorias: 70, porcion: "100 g preparada", consejo: "Rinde bien y acompana muy bien con queso o salsa.", recetas: [{ titulo: "Polenta cremosa", detalle: "Con queso y manteca para una version suave." }, { titulo: "Polenta con tuco", detalle: "Ideal con salsa de tomate y cebolla." }, { titulo: "Bastones de polenta", detalle: "Dejala enfriar y dorala en horno o sarten." }] },
  leche: { nombre: "Leche", categoria: "heladera", calorias: 61, porcion: "100 ml", consejo: "Te sirve tanto para desayunos como para salsas o postres suaves.", recetas: [{ titulo: "Licuado rapido", detalle: "Con banana o manzana para una colacion." }, { titulo: "Salsa blanca simple", detalle: "Para pastas, tartas o verduras." }, { titulo: "Arroz con leche", detalle: "Un clasico rendidor con arroz y azucar." }] },
  "dulce de leche": { nombre: "Dulce de leche", categoria: "heladera", calorias: 315, porcion: "100 g", consejo: "Ideal en porciones chicas porque es bastante energetico.", recetas: [{ titulo: "Tostadas dulces", detalle: "Con pan o galletas para una merienda rapida." }, { titulo: "Panqueques rellenos", detalle: "Perfecto con harina, huevo y leche." }, { titulo: "Postre frio", detalle: "Con banana o manzana en capas." }] },
  huevos: { nombre: "Huevos", categoria: "heladera", calorias: 155, porcion: "100 g", consejo: "Gran base de proteina para desayunos, almuerzos y cenas.", recetas: [{ titulo: "Tortilla de verduras", detalle: "Con cebolla, zanahoria o papa." }, { titulo: "Huevos revueltos", detalle: "Listos en minutos con queso o tomate." }, { titulo: "Frittata al horno", detalle: "Aprovecha sobras de heladera." }] },
  queso: { nombre: "Queso", categoria: "heladera", calorias: 402, porcion: "100 g", consejo: "Suma sabor y saciedad, mejor combinado con verduras o huevo.", recetas: [{ titulo: "Tostado simple", detalle: "Con pan y tomate para una comida corta." }, { titulo: "Gratinado rapido", detalle: "Sobre fideos, polenta o verduras." }, { titulo: "Omelette", detalle: "Con huevo y queso para una cena express." }] },
  yogur: { nombre: "Yogur", categoria: "heladera", calorias: 63, porcion: "100 g", consejo: "Muy bueno para colaciones y desayunos frescos.", recetas: [{ titulo: "Vaso con fruta", detalle: "Con banana o manzana para desayuno rapido." }, { titulo: "Salsa fresca", detalle: "Con limon o hierbas para ensaladas." }, { titulo: "Postre frio", detalle: "Con fruta y un toque de dulce." }] },
  papa: { nombre: "Papa", categoria: "frutas-verduras", calorias: 77, porcion: "100 g", consejo: "Rinde mucho y se adapta a horno, pure o sarten.", recetas: [{ titulo: "Papas al horno", detalle: "Con aceite y especias para acompanar cualquier plato." }, { titulo: "Pure casero", detalle: "Con leche y manteca para una guarnicion simple." }, { titulo: "Tortilla de papa", detalle: "Con huevo y cebolla para una comida completa." }] },
  cebolla: { nombre: "Cebolla", categoria: "frutas-verduras", calorias: 40, porcion: "100 g", consejo: "Es una base excelente para sumar sabor a casi todo.", recetas: [{ titulo: "Sofrito base", detalle: "Con tomate para arroz, pasta o guisos." }, { titulo: "Tarta express", detalle: "Con huevo y queso para una cena practica." }, { titulo: "Cebolla caramelizada", detalle: "Ideal para sandwiches o tartas." }] },
  tomate: { nombre: "Tomate", categoria: "frutas-verduras", calorias: 18, porcion: "100 g", consejo: "Muy util crudo o cocido, con poco aporte calorico.", recetas: [{ titulo: "Ensalada fresca", detalle: "Con lechuga, cebolla y aderezo suave." }, { titulo: "Salsa casera", detalle: "Con cebolla para fideos o arroz." }, { titulo: "Tostadas con tomate", detalle: "Con queso o huevo para una comida rapida." }] },
  zanahoria: { nombre: "Zanahoria", categoria: "frutas-verduras", calorias: 41, porcion: "100 g", consejo: "Suma color, dulzor natural y va tanto cruda como cocida.", recetas: [{ titulo: "Ensalada rallada", detalle: "Con mayonesa o limon segun el momento." }, { titulo: "Salteado de verduras", detalle: "Con arroz o huevo para un plato completo." }, { titulo: "Crema ligera", detalle: "Con cebolla y papa para una sopa rendidora." }] },
  lechuga: { nombre: "Lechuga", categoria: "frutas-verduras", calorias: 15, porcion: "100 g", consejo: "Ideal para platos frescos y livianos.", recetas: [{ titulo: "Ensalada completa", detalle: "Con tomate, huevo y zanahoria." }, { titulo: "Wrap casero", detalle: "Como base fresca para rellenos simples." }, { titulo: "Acompanamiento rapido", detalle: "Con aceite y limon para cualquier comida." }] },
  morron: { nombre: "Morron", categoria: "frutas-verduras", calorias: 31, porcion: "100 g", consejo: "Aporta mucho sabor con pocas calorias.", recetas: [{ titulo: "Morron salteado", detalle: "Con cebolla para arroz o tortillas." }, { titulo: "Rellenos al horno", detalle: "Con arroz, queso o carne si tenes." }, { titulo: "Salsa rustica", detalle: "Con tomate para acompanar pastas." }] },
  manzana: { nombre: "Manzana", categoria: "frutas-verduras", calorias: 52, porcion: "100 g", consejo: "Muy buena para colaciones y postres livianos.", recetas: [{ titulo: "Compota simple", detalle: "Con un toque de azucar o canela." }, { titulo: "Yogur con manzana", detalle: "Desayuno rapido y fresco." }, { titulo: "Horneadas", detalle: "Con un poco de dulce o granola si tenes." }] },
  banana: { nombre: "Banana", categoria: "frutas-verduras", calorias: 89, porcion: "100 g", consejo: "Aporta energia rapida y combina muy bien con lacteos.", recetas: [{ titulo: "Licuado", detalle: "Con leche o yogur para una opcion completa." }, { titulo: "Panqueque con banana", detalle: "Con harina y huevo en version casera." }, { titulo: "Postre frio", detalle: "Con yogur o dulce de leche en poca cantidad." }] },
  naranja: { nombre: "Naranja", categoria: "frutas-verduras", calorias: 47, porcion: "100 g", consejo: "Refrescante y muy buena para sumar vitamina C.", recetas: [{ titulo: "Jugo natural", detalle: "Recien exprimido para desayuno o merienda." }, { titulo: "Ensalada fresca", detalle: "Con lechuga y zanahoria para un giro distinto." }, { titulo: "Postre simple", detalle: "Con yogur para algo fresco y rapido." }] }
};

const state = loadState();

const elements = {
  tabs: [...document.querySelectorAll(".tab")],
  panels: [...document.querySelectorAll(".panel")],
  totalProducts: document.getElementById("totalProducts"),
  totalUnits: document.getElementById("totalUnits"),
  missingItems: document.getElementById("missingItems"),
  lowStockItems: document.getElementById("lowStockItems"),
  urgentExpiryItems: document.getElementById("urgentExpiryItems"),
  lists: {
    alacena: document.getElementById("list-alacena"),
    heladera: document.getElementById("list-heladera"),
    "frutas-verduras": document.getElementById("list-frutas-verduras")
  },
  productCardTemplate: document.getElementById("productCardTemplate"),
  shoppingItemTemplate: document.getElementById("shoppingItemTemplate"),
  manualItemInput: document.getElementById("manualItemInput"),
  addManualItemButton: document.getElementById("addManualItemButton"),
  autoShoppingList: document.getElementById("autoShoppingList"),
  manualShoppingList: document.getElementById("manualShoppingList"),
  autoCount: document.getElementById("autoCount"),
  manualCount: document.getElementById("manualCount"),
  monthLabel: document.getElementById("monthLabel"),
  shareListButton: document.getElementById("shareListButton"),
  copyListButton: document.getElementById("copyListButton"),
  nutritionPhotoInput: document.getElementById("nutritionPhotoInput"),
  nutritionProductInput: document.getElementById("nutritionProductInput"),
  nutritionCategoryInput: document.getElementById("nutritionCategoryInput"),
  analyzeNutritionButton: document.getElementById("analyzeNutritionButton"),
  clearNutritionButton: document.getElementById("clearNutritionButton"),
  photoPreviewWrap: document.getElementById("photoPreviewWrap"),
  photoPreview: document.getElementById("photoPreview"),
  nutritionPlaceholder: document.getElementById("nutritionPlaceholder"),
  nutritionResultBody: document.getElementById("nutritionResultBody"),
  nutritionResultTitle: document.getElementById("nutritionResultTitle"),
  nutritionResultMeta: document.getElementById("nutritionResultMeta"),
  nutritionCalories: document.getElementById("nutritionCalories"),
  nutritionServing: document.getElementById("nutritionServing"),
  nutritionCategoryLabel: document.getElementById("nutritionCategoryLabel"),
  nutritionTip: document.getElementById("nutritionTip"),
  recipeList: document.getElementById("recipeList"),
  nutritionHistoryList: document.getElementById("nutritionHistoryList"),
  knownProductsList: document.getElementById("knownProductsList"),
  installButton: document.getElementById("installButton"),
  productModal: document.getElementById("productModal"),
  productForm: document.getElementById("productForm"),
  modalTitle: document.getElementById("modalTitle"),
  productNameInput: document.getElementById("productNameInput"),
  productCategoryInput: document.getElementById("productCategoryInput"),
  productQuantityInput: document.getElementById("productQuantityInput"),
  productMinimumInput: document.getElementById("productMinimumInput"),
  productExpiryFieldWrap: document.getElementById("productExpiryFieldWrap"),
  productExpiryInput: document.getElementById("productExpiryInput"),
  closeModalButton: document.getElementById("closeModalButton"),
  cancelModalButton: document.getElementById("cancelModalButton"),
  addButtons: [...document.querySelectorAll("[data-open-add]")],
  recipeCardTemplate: document.getElementById("recipeCardTemplate"),
  nutritionHistoryTemplate: document.getElementById("nutritionHistoryTemplate")
};

let deferredPrompt = null;
let editingProductId = null;

bootstrap();

function bootstrap() {
  bindEvents();
  syncMonthlyList();
  render();
  registerServiceWorker();
}

function loadState() {
  const fallback = {
    activeTab: "alacena",
    activeMonth: getCurrentMonthKey(),
    products: buildDefaultProducts(),
    shoppingByMonth: {},
    nutritionHistory: [],
    nutritionDraft: null
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) {
      return fallback;
    }

    const products = Array.isArray(saved.products) && saved.products.length ? saved.products : fallback.products;
    return {
      activeTab: saved.activeTab || fallback.activeTab,
      activeMonth: saved.activeMonth || fallback.activeMonth,
      products: products.map(normalizeProduct).filter(Boolean),
      shoppingByMonth: typeof saved.shoppingByMonth === "object" && saved.shoppingByMonth ? saved.shoppingByMonth : {},
      nutritionHistory: Array.isArray(saved.nutritionHistory) ? saved.nutritionHistory.slice(0, 8) : [],
      nutritionDraft: saved.nutritionDraft || null
    };
  } catch (error) {
    console.warn("No se pudo leer el almacenamiento local:", error);
    return fallback;
  }
}

function buildDefaultProducts() {
  return Object.entries(DEFAULT_PRODUCTS).flatMap(([category, names]) =>
    names.map((name) => ({
      id: crypto.randomUUID(),
      nombre: name,
      categoria: category,
      cantidad: 0,
      minimo: 1,
      comprado: false,
      vencimiento: ""
    }))
  );
}

function normalizeProduct(product) {
  if (!product || !product.nombre || !CATEGORY_LABELS[product.categoria]) {
    return null;
  }

  return {
    id: product.id || crypto.randomUUID(),
    nombre: String(product.nombre).trim(),
    categoria: product.categoria,
    cantidad: Math.max(0, Number(product.cantidad) || 0),
    minimo: Math.max(0, Number(product.minimo) || 0),
    comprado: Boolean(product.comprado),
    vencimiento: normalizeExpiryDate(product.vencimiento)
  };
}

function bindEvents() {
  elements.tabs.forEach((button) => {
    button.addEventListener("click", () => {
      state.activeTab = button.dataset.tab;
      persist();
      renderTabs();
    });
  });

  elements.addButtons.forEach((button) => {
    button.addEventListener("click", () => openProductModal(button.dataset.openAdd));
  });

  Object.entries(elements.lists).forEach(([category, container]) => {
    container.addEventListener("click", (event) => handleProductAction(event, category));
  });

  elements.addManualItemButton.addEventListener("click", addManualShoppingItem);
  elements.manualItemInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addManualShoppingItem();
    }
  });

  elements.manualShoppingList.addEventListener("click", handleManualItemActions);
  elements.manualShoppingList.addEventListener("change", handleShoppingCheck);
  elements.autoShoppingList.addEventListener("change", handleShoppingCheck);
  elements.shareListButton.addEventListener("click", shareShoppingList);
  elements.copyListButton.addEventListener("click", copyShoppingList);
  elements.analyzeNutritionButton.addEventListener("click", analyzeNutritionProduct);
  elements.clearNutritionButton.addEventListener("click", clearNutritionDraft);
  elements.nutritionPhotoInput.addEventListener("change", handleNutritionPhotoChange);
  elements.nutritionHistoryList.addEventListener("click", handleNutritionHistoryAction);
  elements.productCategoryInput.addEventListener("change", handleProductCategoryChange);

  elements.productForm.addEventListener("submit", saveProductFromModal);
  elements.closeModalButton.addEventListener("click", closeProductModal);
  elements.cancelModalButton.addEventListener("click", closeProductModal);

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    elements.installButton.classList.remove("hidden");
  });

  elements.installButton.addEventListener("click", async () => {
    if (!deferredPrompt) {
      return;
    }

    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    elements.installButton.classList.add("hidden");
  });
}

function handleProductAction(event, category) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const card = button.closest("[data-product-id]");
  if (!card) {
    return;
  }

  const productId = card.dataset.productId;
  const action = button.dataset.action;

  if (action === "increase") {
    updateProductQuantity(productId, 1);
  }

  if (action === "decrease") {
    updateProductQuantity(productId, -1);
  }

  if (action === "delete") {
    deleteProduct(productId, category);
  }

  if (action === "edit") {
    openProductModal(category, productId);
  }
}

function updateProductQuantity(productId, delta) {
  state.products = state.products.map((product) => {
    if (product.id !== productId) {
      return product;
    }

    return {
      ...product,
      cantidad: Math.max(0, product.cantidad + delta),
      comprado: product.cantidad + delta > 0 ? false : product.comprado
    };
  });

  persistAndRender();
}

function deleteProduct(productId, category) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) {
    return;
  }

  const confirmed = window.confirm(`Borrar "${product.nombre}" de ${CATEGORY_LABELS[category]}?`);
  if (!confirmed) {
    return;
  }

  state.products = state.products.filter((item) => item.id !== productId);
  persistAndRender();
  showToast("Producto borrado.");
}

function openProductModal(category, productId = null) {
  editingProductId = productId;
  const product = state.products.find((item) => item.id === productId);

  elements.modalTitle.textContent = product ? "Editar producto" : "Agregar producto";
  elements.productNameInput.value = product?.nombre || "";
  elements.productCategoryInput.value = product?.categoria || category || "alacena";
  elements.productQuantityInput.value = String(product?.cantidad ?? 0);
  elements.productMinimumInput.value = String(product?.minimo ?? 0);
  elements.productExpiryInput.value = product?.vencimiento || "";
  updateProductExpiryFieldVisibility(elements.productCategoryInput.value);
  elements.productModal.showModal();
  elements.productNameInput.focus();
}

function closeProductModal() {
  elements.productModal.close();
  elements.productForm.reset();
  updateProductExpiryFieldVisibility("alacena");
  editingProductId = null;
}

function saveProductFromModal(event) {
  event.preventDefault();
  const nombre = elements.productNameInput.value.trim();
  const categoria = elements.productCategoryInput.value;
  const cantidad = Math.max(0, Number(elements.productQuantityInput.value) || 0);
  const minimo = Math.max(0, Number(elements.productMinimumInput.value) || 0);
  const vencimiento = isPerishableCategory(categoria) ? normalizeExpiryDate(elements.productExpiryInput.value) : "";

  if (!nombre) {
    elements.productNameInput.focus();
    return;
  }

  if (editingProductId) {
    state.products = state.products.map((product) =>
      product.id === editingProductId
        ? { ...product, nombre, categoria, cantidad, minimo, comprado: cantidad > 0 ? false : product.comprado, vencimiento }
        : product
    );
    showToast("Producto actualizado.");
  } else {
    state.products.push({
      id: crypto.randomUUID(),
      nombre,
      categoria,
      cantidad,
      minimo,
      comprado: false,
      vencimiento
    });
    showToast("Producto agregado.");
  }

  closeProductModal();
  persistAndRender();
}

function syncMonthlyList() {
  const currentMonth = getCurrentMonthKey();
  if (state.activeMonth !== currentMonth) {
    state.activeMonth = currentMonth;
  }

  if (!state.shoppingByMonth[state.activeMonth]) {
    state.shoppingByMonth[state.activeMonth] = [];
  }
}

function addManualShoppingItem() {
  const nombre = elements.manualItemInput.value.trim();
  if (!nombre) {
    elements.manualItemInput.focus();
    return;
  }

  state.shoppingByMonth[state.activeMonth].push({
    id: crypto.randomUUID(),
    nombre,
    comprado: false
  });

  elements.manualItemInput.value = "";
  persistAndRender();
  showToast("Item sumado a la lista.");
}

function handleManualItemActions(event) {
  const button = event.target.closest("button[data-action='remove-manual']");
  if (!button) {
    return;
  }

  const item = button.closest("[data-shopping-id]");
  if (!item) {
    return;
  }

  const itemId = item.dataset.shoppingId;
  state.shoppingByMonth[state.activeMonth] = getManualItems().filter((entry) => entry.id !== itemId);
  persistAndRender();
  showToast("Item quitado.");
}

function handleShoppingCheck(event) {
  const input = event.target.closest(".shopping-check");
  if (!input) {
    return;
  }

  const row = input.closest("[data-shopping-id]");
  if (!row) {
    return;
  }

  if (row.dataset.kind === "manual") {
    state.shoppingByMonth[state.activeMonth] = getManualItems().map((item) =>
      item.id === row.dataset.shoppingId ? { ...item, comprado: input.checked } : item
    );
  } else {
    state.products = state.products.map((product) =>
      product.id === row.dataset.shoppingId ? { ...product, comprado: input.checked } : product
    );
  }

  persist();
  renderShoppingLists();
}

function getMissingProducts() {
  return state.products
    .filter((product) => product.cantidad === 0)
    .map((product) => ({
      id: product.id,
      nombre: product.nombre,
      comprado: Boolean(product.comprado),
      kind: "auto",
      extra: CATEGORY_LABELS[product.categoria]
    }));
}

function getLowStockProducts() {
  return state.products.filter((product) =>
    product.minimo > 0 && product.cantidad > 0 && product.cantidad <= product.minimo
  );
}

function getUrgentExpiryProducts() {
  return state.products.filter((product) => {
    const expiryState = getExpiryState(product);
    return expiryState === "soon" || expiryState === "expired";
  });
}

function getManualItems() {
  const items = state.shoppingByMonth[state.activeMonth] || [];
  return items.map((item) => ({
    id: item.id || crypto.randomUUID(),
    nombre: String(item.nombre || "").trim(),
    comprado: Boolean(item.comprado)
  })).filter((item) => item.nombre);
}

function render() {
  renderTabs();
  renderProducts();
  renderShoppingLists();
  renderOverview();
  renderNutrition();
}

function renderTabs() {
  elements.tabs.forEach((button) => {
    const isActive = button.dataset.tab === state.activeTab;
    button.classList.toggle("active", isActive);
  });

  elements.panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${state.activeTab}`);
  });
}

function renderProducts() {
  Object.entries(elements.lists).forEach(([category, container]) => {
    container.innerHTML = "";
    const products = state.products
      .filter((product) => product.categoria === category)
      .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

    if (!products.length) {
      container.append(createEmptyState("Todavia no hay productos en esta seccion."));
      return;
    }

    products.forEach((product) => {
      const fragment = elements.productCardTemplate.content.cloneNode(true);
      const card = fragment.querySelector(".product-card");
      const badge = fragment.querySelector(".product-badge");
      card.dataset.productId = product.id;
      card.dataset.stockState = getProductStockState(product);
      card.dataset.expiryState = getExpiryState(product);
      fragment.querySelector(".product-name").textContent = product.nombre;
      fragment.querySelector(".product-caption").textContent = buildProductCaption(product);
      fragment.querySelector(".counter-value").textContent = String(product.cantidad);

      const expiryBadge = getExpiryBadge(product);
      if (expiryBadge) {
        badge.classList.remove("hidden");
        badge.dataset.expiryState = expiryBadge.state;
        badge.textContent = expiryBadge.label;
      }

      container.append(fragment);
    });
  });
}

function renderShoppingLists() {
  const missingProducts = getMissingProducts();
  const manualItems = getManualItems();
  const monthText = new Intl.DateTimeFormat("es-UY", { month: "long", year: "numeric" })
    .format(new Date(`${state.activeMonth}-01T12:00:00`));

  elements.monthLabel.textContent = `Lista de ${capitalize(monthText)}`;
  elements.autoCount.textContent = String(missingProducts.length);
  elements.manualCount.textContent = String(manualItems.length);

  renderShoppingColumn(elements.autoShoppingList, missingProducts, "auto");
  renderShoppingColumn(elements.manualShoppingList, manualItems, "manual");
}

function renderShoppingColumn(container, items, kind) {
  container.innerHTML = "";

  if (!items.length) {
    const message = kind === "auto"
      ? "Cuando un producto quede en cero, aparece aca solo."
      : "Agrega extras para que tu lista del mes quede completa.";
    container.append(createEmptyState(message));
    return;
  }

  items.forEach((item) => {
    const fragment = elements.shoppingItemTemplate.content.cloneNode(true);
    const row = fragment.querySelector(".shopping-item");
    const checkbox = fragment.querySelector(".shopping-check");
    const name = fragment.querySelector(".shopping-item-name");
    const removeButton = fragment.querySelector("[data-action='remove-manual']");

    row.dataset.shoppingId = item.id;
    row.dataset.kind = kind;
    row.classList.toggle("is-checked", Boolean(item.comprado));
    checkbox.checked = Boolean(item.comprado);
    name.textContent = kind === "auto" ? `${item.nombre} - ${item.extra}` : item.nombre;

    if (kind === "manual") {
      removeButton.classList.remove("hidden");
    }

    container.append(fragment);
  });
}

function renderOverview() {
  const totalProducts = state.products.length;
  const totalUnits = state.products.reduce((sum, product) => sum + product.cantidad, 0);
  const missingItems =
    getMissingProducts().filter((item) => !item.comprado).length +
    getManualItems().filter((item) => !item.comprado).length;
  const lowStockItems = getLowStockProducts().length;
  const urgentExpiryItems = getUrgentExpiryProducts().length;

  elements.totalProducts.textContent = String(totalProducts);
  elements.totalUnits.textContent = String(totalUnits);
  elements.missingItems.textContent = String(missingItems);
  elements.lowStockItems.textContent = String(lowStockItems);
  elements.urgentExpiryItems.textContent = String(urgentExpiryItems);
}

function renderNutrition() {
  renderKnownProducts();
  renderNutritionDraft();
  renderNutritionHistory();
}

function renderKnownProducts() {
  const names = new Set([
    ...state.products.map((product) => product.nombre),
    ...Object.values(NUTRITION_LIBRARY).map((item) => item.nombre)
  ]);

  elements.knownProductsList.innerHTML = "";
  [...names].sort((a, b) => a.localeCompare(b, "es")).forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    elements.knownProductsList.append(option);
  });
}

function handleNutritionPhotoChange(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const photoData = typeof reader.result === "string" ? reader.result : "";
    state.nutritionDraft = {
      ...(state.nutritionDraft || {}),
      photoData
    };
    persist();
    renderNutritionDraft();
  };
  reader.readAsDataURL(file);
}

function clearNutritionDraft() {
  state.nutritionDraft = null;
  elements.nutritionPhotoInput.value = "";
  elements.nutritionProductInput.value = "";
  elements.nutritionCategoryInput.value = "alacena";
  persist();
  renderNutritionDraft();
  renderNutritionHistory();
}

async function analyzeNutritionProduct() {
  const typedName = elements.nutritionProductInput.value.trim();
  const typedCategory = elements.nutritionCategoryInput.value;
  const matched = findNutritionMatch(typedName, typedCategory);

  if (!typedName && !matched) {
    elements.nutritionProductInput.focus();
    return;
  }

  const result = matched || buildFallbackNutrition(typedName, typedCategory);
  const analysis = {
    id: crypto.randomUUID(),
    nombre: result.nombre,
    categoria: result.categoria,
    calorias: result.calorias,
    porcion: result.porcion,
    consejo: result.consejo,
    recetas: [],
    fuente: matched ? "estimacion local" : "estimacion general",
    fecha: new Date().toISOString(),
    photoData: state.nutritionDraft?.photoData || ""
  };

  state.nutritionDraft = analysis;
  persist();
  renderNutritionDraft();
  renderRecipeLoading(result.nombre);

  try {
    analysis.recetas = await fetchOnlineRecipes(result.nombre);
  } catch (error) {
    console.warn("No se pudieron obtener recetas online:", error);
    analysis.recetas = [];
  }

  state.nutritionHistory = [
    analysis,
    ...state.nutritionHistory.filter((item) => item.nombre !== analysis.nombre)
  ].slice(0, 8);

  state.nutritionDraft = analysis;
  persist();
  renderNutritionDraft();
  renderNutritionHistory();
  showToast(analysis.recetas.length ? "Analisis y recetas online listos." : "Analisis listo. No encontre recetas online ahora.");
}

function findNutritionMatch(name, category) {
  const normalizedName = normalizeText(name);
  if (!normalizedName) {
    return null;
  }

  const direct = Object.entries(NUTRITION_LIBRARY).find(([key, value]) =>
    key === normalizedName || normalizeText(value.nombre) === normalizedName
  );

  if (direct) {
    return direct[1];
  }

  const partial = Object.entries(NUTRITION_LIBRARY).find(([key, value]) =>
    normalizedName.includes(key) || key.includes(normalizedName) || normalizeText(value.nombre).includes(normalizedName)
  );

  if (partial) {
    return partial[1];
  }

  const stockMatch = state.products.find((product) => normalizeText(product.nombre) === normalizedName);
  if (stockMatch) {
    return buildFallbackNutrition(stockMatch.nombre, stockMatch.categoria || category);
  }

  return null;
}

function buildFallbackNutrition(name, category) {
  const normalizedCategory = CATEGORY_LABELS[category] ? category : "alacena";
  const byCategory = {
    alacena: {
      calorias: 180,
      porcion: "100 g",
      consejo: "Usalo como base y sumale verduras o proteina para equilibrar la comida.",
      recetas: [
        { titulo: "Plato rapido de alacena", detalle: "Sumalo a cebolla, tomate o huevo para resolver una comida." },
        { titulo: "Version al horno", detalle: "Con queso o salsa para darle mas sabor sin complicarte." },
        { titulo: "Acompanamiento simple", detalle: "Sirve como base para almuerzo o cena con lo que tengas." }
      ]
    },
    heladera: {
      calorias: 120,
      porcion: "100 g",
      consejo: "Conviene revisar la porcion porque muchos productos de heladera cambian bastante.",
      recetas: [
        { titulo: "Combinacion express", detalle: "Usalo con pan, verduras o huevos para una comida rapida." },
        { titulo: "Relleno practico", detalle: "Sirve para sandwiches, wraps o tortillas." },
        { titulo: "Salsa o dip", detalle: "Puede convertirse en acompanamiento o toque final." }
      ]
    },
    "frutas-verduras": {
      calorias: 45,
      porcion: "100 g",
      consejo: "Muy buena opcion para sumar volumen, fibra y frescura a tus platos.",
      recetas: [
        { titulo: "Ensalada simple", detalle: "Combinalo con otros vegetales o un aderezo suave." },
        { titulo: "Salteado rapido", detalle: "Va bien con arroz, huevo o fideos." },
        { titulo: "Guarnicion al horno", detalle: "Con aceite y especias para acompanar lo que tengas." }
      ]
    }
  };

  return {
    nombre: name || "Producto sin identificar",
    categoria: normalizedCategory,
    ...byCategory[normalizedCategory]
  };
}

function renderNutritionDraft() {
  const draft = state.nutritionDraft;
  const hasPhoto = Boolean(draft?.photoData);

  elements.photoPreviewWrap.classList.toggle("hidden", !hasPhoto);
  if (hasPhoto) {
    elements.photoPreview.src = draft.photoData;
  } else {
    elements.photoPreview.removeAttribute("src");
  }

  if (!draft?.nombre) {
    elements.nutritionPlaceholder.classList.remove("hidden");
    elements.nutritionResultBody.classList.add("hidden");
    return;
  }

  elements.nutritionProductInput.value = draft.nombre;
  elements.nutritionCategoryInput.value = draft.categoria || "alacena";
  elements.nutritionPlaceholder.classList.add("hidden");
  elements.nutritionResultBody.classList.remove("hidden");
  elements.nutritionResultTitle.textContent = draft.nombre;
  elements.nutritionResultMeta.textContent = `Calorias estimadas por ${draft.porcion} · Fuente nutricional: ${draft.fuente || "estimacion local"} · Recetas priorizadas con tu stock actual`;
  elements.nutritionCalories.textContent = String(draft.calorias);
  elements.nutritionServing.textContent = draft.porcion;
  elements.nutritionCategoryLabel.textContent = CATEGORY_LABELS[draft.categoria] || "General";
  elements.nutritionTip.textContent = draft.consejo;
  renderRecipeList(draft.recetas || []);
}

function renderRecipeList(recipes) {
  elements.recipeList.innerHTML = "";

  if (!recipes.length) {
    elements.recipeList.append(createEmptyState("No encontre recetas online para este producto en este momento."));
    return;
  }

  recipes.forEach((recipe) => {
    const fragment = elements.recipeCardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".recipe-card");
    const title = fragment.querySelector(".recipe-title");
    const copy = fragment.querySelector(".recipe-copy");
    title.textContent = recipe.titulo;
    copy.textContent = recipe.detalle;

    if (recipe.stockMessage) {
      const stockMeta = document.createElement("p");
      stockMeta.className = "recipe-meta";
      stockMeta.textContent = recipe.stockMessage;
      card.append(stockMeta);
    }

    if (recipe.sourceUrl) {
      const link = document.createElement("a");
      link.className = "recipe-link";
      link.href = recipe.sourceUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = recipe.sourceLabel || "Abrir receta";
      card.append(link);
    }

    elements.recipeList.append(fragment);
  });
}

function renderRecipeLoading(productName) {
  elements.recipeList.innerHTML = "";
  elements.recipeList.append(createEmptyState(`Buscando recetas online para ${productName}...`));
}

async function fetchOnlineRecipes(productName) {
  const ingredientQuery = toIngredientQuery(productName);
  const ingredientResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredientQuery)}`);
  const ingredientData = await ingredientResponse.json();

  let meals = Array.isArray(ingredientData.meals) ? ingredientData.meals.slice(0, 3) : [];

  if (!meals.length) {
    const searchResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(productName)}`);
    const searchData = await searchResponse.json();
    meals = Array.isArray(searchData.meals) ? searchData.meals.slice(0, 3) : [];
  }

  if (!meals.length) {
    return [];
  }

  const detailedMeals = await Promise.all(
    meals.map(async (meal) => {
      if (meal.strInstructions) {
        return meal;
      }

      const detailResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(meal.idMeal)}`);
      const detailData = await detailResponse.json();
      return Array.isArray(detailData.meals) ? detailData.meals[0] : meal;
    })
  );

  const stockedNames = getAvailableStockNames();
  const ranked = detailedMeals.map((meal) => {
    const ingredients = extractMealIngredients(meal);
    const matchData = countRecipeStockMatches(ingredients, stockedNames);

    return {
      titulo: meal.strMeal,
      detalle: buildRecipeSummary(meal),
      sourceUrl: meal.strSource || meal.strYoutube || `https://www.themealdb.com/meal/${meal.idMeal}`,
      sourceLabel: meal.strSource ? "Ver receta" : meal.strYoutube ? "Ver video" : "Abrir ficha",
      stockMatches: matchData.matches,
      stockMessage: buildRecipeStockMessage(matchData.matches, ingredients.length, matchData.available)
    };
  });

  ranked.sort((a, b) => b.stockMatches - a.stockMatches);
  const topRanked = ranked.slice(0, 3);

  return Promise.all(
    topRanked.map(async (recipe) => ({
      ...recipe,
      titulo: await translateRecipeText(recipe.titulo),
      detalle: await translateRecipeText(recipe.detalle)
    }))
  );
}

function buildRecipeSummary(meal) {
  const parts = [];

  if (meal.strCategory) {
    parts.push(meal.strCategory);
  }

  if (meal.strArea) {
    parts.push(meal.strArea);
  }

  const intro = parts.length ? `${parts.join(" - ")}.` : "";
  const instructions = truncateText((meal.strInstructions || "").replace(/\s+/g, " ").trim(), 140);
  return `${intro} ${instructions}`.trim();
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trim()}...`;
}

function toIngredientQuery(productName) {
  const normalized = normalizeText(productName);
  const aliases = {
    huevos: "egg",
    huevo: "egg",
    leche: "milk",
    queso: "cheese",
    yogur: "yogurt",
    harina: "flour",
    arroz: "rice",
    fideos: "pasta",
    polenta: "cornmeal",
    papa: "potatoes",
    cebolla: "onion",
    tomate: "tomato",
    zanahoria: "carrot",
    lechuga: "lettuce",
    morron: "pepper",
    manzana: "apple",
    banana: "banana",
    naranja: "orange",
    mayonesa: "mayonnaise",
    ketchup: "ketchup"
  };

  return aliases[normalized] || normalized.replace(/\s+/g, "_");
}

function getAvailableStockNames() {
  return state.products
    .filter((product) => product.cantidad > 0)
    .map((product) => normalizeIngredientName(product.nombre));
}

function extractMealIngredients(meal) {
  const ingredients = [];

  for (let index = 1; index <= 20; index += 1) {
    const value = meal[`strIngredient${index}`];
    if (!value || !String(value).trim()) {
      continue;
    }
    ingredients.push(String(value).trim());
  }

  return ingredients;
}

function countRecipeStockMatches(recipeIngredients, stockedNames) {
  const normalizedStock = new Set(stockedNames);
  const available = [];
  let matches = 0;

  recipeIngredients.forEach((ingredient) => {
    const normalizedIngredient = normalizeIngredientName(ingredient);
    const hasMatch = [...normalizedStock].some((stockItem) =>
      normalizedIngredient.includes(stockItem) ||
      stockItem.includes(normalizedIngredient) ||
      ingredientAliasMatch(normalizedIngredient, stockItem)
    );

    if (hasMatch) {
      matches += 1;
      available.push(ingredient);
    }
  });

  return { matches, available };
}

function buildRecipeStockMessage(matches, total, available) {
  if (!total) {
    return "No pude comparar ingredientes con tu stock.";
  }

  if (!matches) {
    return "No detecte ingredientes claros de esta receta en tu stock actual.";
  }

  const preview = available.slice(0, 3).join(", ");
  const suffix = available.length > 3 ? "..." : "";
  return `Tenes ${matches} de ${total} ingredientes detectados: ${preview}${suffix}`;
}

function normalizeIngredientName(text) {
  return normalizeText(text)
    .replace(/\b(fresh|dried|large|small|red|green|whole|ground|minced|extra|virgin|skimmed|full fat)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function ingredientAliasMatch(ingredientName, stockName) {
  const aliases = {
    egg: ["huevo", "huevos"],
    eggs: ["huevo", "huevos"],
    milk: ["leche"],
    cheese: ["queso"],
    onion: ["cebolla"],
    tomato: ["tomate"],
    tomatoes: ["tomate"],
    carrot: ["zanahoria"],
    carrots: ["zanahoria"],
    potato: ["papa", "potato", "potatoes"],
    potatoes: ["papa", "potato", "potatoes"],
    rice: ["arroz"],
    flour: ["harina"],
    pasta: ["fideos"],
    lettuce: ["lechuga"],
    pepper: ["morron", "pimiento"],
    yogurt: ["yogur", "yogurt"],
    yoghurt: ["yogur", "yogurt"],
    orange: ["naranja"],
    banana: ["banana"],
    apple: ["manzana"],
    mayonnaise: ["mayonesa"],
    ketchup: ["ketchup"]
  };

  const ingredientAliases = aliases[ingredientName] || [];
  const stockAliases = aliases[stockName] || [];
  return ingredientAliases.includes(stockName) || stockAliases.includes(ingredientName);
}

async function translateRecipeText(text) {
  const cleanText = String(text || "").trim();
  if (!cleanText) {
    return "";
  }

  try {
    const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanText)}&langpair=en|es`);
    const data = await response.json();
    const translated = data?.responseData?.translatedText;
    return translated ? decodeHtmlEntities(translated) : cleanText;
  } catch (error) {
    console.warn("No se pudo traducir el texto de receta:", error);
    return cleanText;
  }
}

function decodeHtmlEntities(text) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

function renderNutritionHistory() {
  elements.nutritionHistoryList.innerHTML = "";

  if (!state.nutritionHistory.length) {
    elements.nutritionHistoryList.append(createEmptyState("Todavia no guardaste analisis nutricionales."));
    return;
  }

  state.nutritionHistory.forEach((entry) => {
    const fragment = elements.nutritionHistoryTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".history-card");
    card.dataset.historyId = entry.id;
    fragment.querySelector(".history-title").textContent = entry.nombre;
    fragment.querySelector(".history-copy").textContent =
      `${entry.calorias} kcal por ${entry.porcion} - ${CATEGORY_LABELS[entry.categoria] || "General"}`;
    elements.nutritionHistoryList.append(fragment);
  });
}

function handleNutritionHistoryAction(event) {
  const button = event.target.closest("button[data-action='reuse-nutrition']");
  if (!button) {
    return;
  }

  const card = button.closest("[data-history-id]");
  if (!card) {
    return;
  }

  const entry = state.nutritionHistory.find((item) => item.id === card.dataset.historyId);
  if (!entry) {
    return;
  }

  state.nutritionDraft = entry;
  state.activeTab = "nutricion";
  persist();
  render();
}

async function shareShoppingList() {
  const text = buildShoppingListText();

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Lista de compras",
        text
      });
      showToast("Lista lista para compartir.");
      return;
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }
    }
  }

  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
  showToast("Abri una opcion para compartir la lista.");
}

async function copyShoppingList() {
  try {
    await navigator.clipboard.writeText(buildShoppingListText());
    showToast("Lista copiada.");
  } catch (error) {
    showToast("No se pudo copiar. Proba compartirla.");
  }
}

function buildShoppingListText() {
  const missing = getMissingProducts().filter((item) => !item.comprado);
  const manual = getManualItems().filter((item) => !item.comprado);
  const lines = [
    `Lista de compras - ${elements.monthLabel.textContent}`,
    ""
  ];

  if (missing.length) {
    lines.push("Faltantes automaticos:");
    missing.forEach((item) => {
      lines.push(`- ${item.nombre} (${item.extra})`);
    });
    lines.push("");
  }

  if (manual.length) {
    lines.push("Agregados manuales:");
    manual.forEach((item) => {
      lines.push(`- ${item.nombre}`);
    });
    lines.push("");
  }

  if (!missing.length && !manual.length) {
    lines.push("Este mes no hay nada pendiente.");
  }

  return lines.join("\n").trim();
}

function createEmptyState(message) {
  const block = document.createElement("div");
  block.className = "empty-state";
  block.textContent = message;
  return block;
}

function persistAndRender() {
  syncMonthlyList();
  persist();
  render();
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    activeTab: state.activeTab,
    activeMonth: state.activeMonth,
    products: state.products,
    shoppingByMonth: state.shoppingByMonth,
    nutritionHistory: state.nutritionHistory,
    nutritionDraft: state.nutritionDraft
  }));
}

function getCurrentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function normalizeExpiryDate(value) {
  if (!value || typeof value !== "string") {
    return "";
  }

  const trimmed = value.trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : "";
}

function isPerishableCategory(category) {
  return category === "heladera" || category === "frutas-verduras";
}

function handleProductCategoryChange() {
  updateProductExpiryFieldVisibility(elements.productCategoryInput.value);
}

function updateProductExpiryFieldVisibility(category) {
  const showExpiry = isPerishableCategory(category);
  elements.productExpiryFieldWrap.classList.toggle("hidden", !showExpiry);

  if (!showExpiry) {
    elements.productExpiryInput.value = "";
  }
}

function parseLocalDate(dateText) {
  if (!normalizeExpiryDate(dateText)) {
    return null;
  }

  const [year, month, day] = dateText.split("-").map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function getTodayReference() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
}

function getDaysUntilExpiry(dateText) {
  const parsed = parseLocalDate(dateText);
  if (!parsed) {
    return null;
  }

  const today = getTodayReference();
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((parsed.getTime() - today.getTime()) / msPerDay);
}

function getExpiryState(product) {
  if (!isPerishableCategory(product.categoria) || !product.vencimiento) {
    return "none";
  }

  const daysUntil = getDaysUntilExpiry(product.vencimiento);
  if (daysUntil === null) {
    return "none";
  }

  if (daysUntil < 0) {
    return "expired";
  }

  if (daysUntil <= 3) {
    return "soon";
  }

  return "normal";
}

function formatExpiryDate(dateText) {
  const parsed = parseLocalDate(dateText);
  if (!parsed) {
    return "";
  }

  return new Intl.DateTimeFormat("es-UY", {
    day: "2-digit",
    month: "2-digit"
  }).format(parsed);
}

function buildExpiryMessage(product) {
  if (!isPerishableCategory(product.categoria) || !product.vencimiento) {
    return "";
  }

  const daysUntil = getDaysUntilExpiry(product.vencimiento);
  if (daysUntil === null) {
    return "";
  }

  if (daysUntil < 0) {
    const daysExpired = Math.abs(daysUntil);
    return daysExpired === 1 ? "Vencido ayer" : `Vencido hace ${daysExpired} dias`;
  }

  if (daysUntil === 0) {
    return "Vence hoy";
  }

  if (daysUntil === 1) {
    return "Vence manana";
  }

  if (daysUntil <= 3) {
    return `Vence en ${daysUntil} dias`;
  }

  return `Vence ${formatExpiryDate(product.vencimiento)}`;
}

function getExpiryBadge(product) {
  const state = getExpiryState(product);
  if (state === "none") {
    return null;
  }

  if (state === "expired") {
    return { state, label: "Vencido" };
  }

  if (state === "soon") {
    return { state, label: "Por vencer" };
  }

  return { state, label: "En fecha" };
}

function getProductStockState(product) {
  if (product.cantidad === 0) {
    return "empty";
  }

  if (product.minimo > 0 && product.cantidad <= product.minimo) {
    return "low";
  }

  return "ok";
}

function buildProductCaption(product) {
  const expiryMessage = buildExpiryMessage(product);

  if (product.cantidad === 0) {
    return expiryMessage ? `Sin stock - ${expiryMessage}` : "Sin stock";
  }

  if (product.minimo > 0 && product.cantidad <= product.minimo) {
    return expiryMessage
      ? `Stock bajo - Minimo ${product.minimo} - ${expiryMessage}`
      : `Stock bajo - Minimo ${product.minimo}`;
  }

  if (product.minimo > 0) {
    return expiryMessage
      ? `Disponible - Minimo ${product.minimo} - ${expiryMessage}`
      : `Disponible - Minimo ${product.minimo}`;
  }

  return expiryMessage ? `Disponible - ${expiryMessage}` : "Disponible";
}

function showToast(message) {
  const existingToast = document.querySelector(".toast");
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.append(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 2200);
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register("./service-worker.js", {
      updateViaCache: "none"
    });
    await registration.update();

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (window.__controlCocinaRefreshing) {
        return;
      }

      window.__controlCocinaRefreshing = true;
      window.location.reload();
    });
  } catch (error) {
    console.warn("No se pudo registrar el service worker:", error);
  }
}
