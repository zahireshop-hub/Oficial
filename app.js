const whatsappNumber = "584125690194";
const productGrid = document.querySelector("#product-grid");

document.querySelector("#current-year").textContent = new Date().getFullYear();

function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl("Hola ZahireShop, quisiera información sobre sus productos.");
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

function addProduct(product) {
  if (!product || typeof product.nombre !== "string" || !product.nombre.trim()) {
    return;
  }

  const card = document.createElement("article");
  card.className = "product-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image-wrap";

  if (typeof product.imagen === "string" && product.imagen.trim()) {
    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.imagen;
    image.alt = product.nombre;
    image.loading = "lazy";
    image.addEventListener("error", () => {
      image.replaceWith(makeImagePlaceholder());
    }, { once: true });
    imageWrap.append(image);
  } else {
    imageWrap.append(makeImagePlaceholder());
  }

  const details = document.createElement("div");
  details.className = "product-info";

  if (typeof product.categoria === "string" && product.categoria.trim()) {
    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.categoria;
    details.append(category);
  }

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.nombre;
  details.append(name);

  if (typeof product.precio === "string" || typeof product.precio === "number") {
    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = String(product.precio);
    details.append(price);
  }

  const order = document.createElement("a");
  order.className = "product-order";
  order.textContent = "Consultar por WhatsApp ↗";
  order.href = whatsappUrl(`Hola ZahireShop, me interesa: ${product.nombre}.`);
  order.target = "_blank";
  order.rel = "noopener noreferrer";
  details.append(order);

  card.append(imageWrap, details);
  productGrid.append(card);
}

function makeImagePlaceholder() {
  const placeholder = document.createElement("span");
  placeholder.className = "product-image-placeholder";
  placeholder.textContent = "Z";
  placeholder.setAttribute("aria-hidden", "true");
  return placeholder;
}

function showEmptyCatalog() {
  const empty = document.createElement("div");
  empty.className = "empty-catalog";

  const mark = document.createElement("span");
  mark.className = "empty-catalog-mark";
  mark.textContent = "♡";
  mark.setAttribute("aria-hidden", "true");

  const title = document.createElement("h3");
  title.textContent = "Estamos preparando algo especial";

  const description = document.createElement("p");
  description.textContent = "Pronto encontrarás aquí nuestra selección. Escríbenos y te ayudaremos a encontrar lo que buscas.";

  const contact = document.createElement("a");
  contact.textContent = "Consultar por WhatsApp ↗";
  contact.href = whatsappUrl("Hola ZahireShop, quisiera conocer los productos disponibles.");
  contact.target = "_blank";
  contact.rel = "noopener noreferrer";

  empty.append(mark, title, description, contact);
  productGrid.replaceChildren(empty);
}

async function loadCatalog() {
  try {
    const response = await fetch("./productos.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`No se pudo cargar productos.json: HTTP ${response.status}`);
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      throw new Error("productos.json debe contener una lista de productos.");
    }

    productGrid.replaceChildren();
    products.forEach(addProduct);

    if (productGrid.childElementCount === 0) {
      showEmptyCatalog();
    }
  } catch (error) {
    console.error("Error al cargar el catálogo:", error);
    const message = document.createElement("p");
    message.className = "catalog-message";
    message.textContent = "No pudimos cargar el catálogo. Vuelve a intentarlo más tarde o contáctanos por WhatsApp.";
    productGrid.replaceChildren(message);
  }
}

loadCatalog();
