import { productos } from "./products.js";
import { addToCart, getTotal, getEnvio } from "./cart.js";
import { removeFromCart, deleteItem } from "./cart.js";
import { cart } from "./cart.js";

export function renderCards() {
  const container = document.getElementById("cards");

  container.innerHTML = productos.map((p, i) => `
    <div class="card">
      <div class="card-slider">
        ${p.imgs.map(img => `<img src="${img}">`).join("")}
      </div>
      <div class="dots">
        ${p.imgs.map((_, i) => `<span data-index="${i}"></span>`).join("")}
      </div>
      <div class="card-content">
        <h3>${p.nombre}</h3>
        <div class="price">$${p.precio} | Stock: ${p.stock}</div>
        <button ${p.stock <= 0 ? "disabled" : ""} onclick="window.add(${i})">
          Agregar
        </button>
        <button ${p.stock <= 0 ? "disabled" : ""} onclick="window.buyNow(${i})" class="buy-now">
          Comprar ahora
        </button>
      </div>
    </div>
  `).join("");
  setTimeout(() => {
    document.querySelectorAll(".card").forEach(card => {
      const slider = card.querySelector(".card-slider");
      const dots = card.querySelectorAll(".dots span");

      if (!slider || dots.length === 0) return;

      dots[0].classList.add("active");

      slider.addEventListener("scroll", () => {
        const index = Math.round(slider.scrollLeft / slider.offsetWidth);

        dots.forEach(d => d.classList.remove("active"));
        if (dots[index]) dots[index].classList.add("active");
      });
    });
  }, 0);
  document.querySelectorAll(".card-slider").forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener("mousedown", (e) => {
      isDown = true;
      slider.classList.add("active");
      startX = e.pageX;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener("mouseleave", () => {
      isDown = false;
    });

    slider.addEventListener("mouseup", () => {
      isDown = false;
    });

    slider.addEventListener("mousemove", (e) => {
      if (!isDown) return;

      e.preventDefault();

      const walk = (e.pageX - startX) * 1.2;
      slider.scrollLeft = scrollLeft - walk;
    });
  });
}

export function renderCart() {
  const modal = document.getElementById("modal");

  modal.style.display = "flex";

  if (cart.length === 0) {
    modal.innerHTML = `
      <div class="box">
        <h2>Carrito</h2>
        <p>El carrito está vacío</p>
        <button onclick="window.closeCart()">Cerrar</button>
      </div>
    `;
    return;
  }

  const cliente = JSON.parse(localStorage.getItem("cliente") || "{}");

  modal.innerHTML = `
    <div class="box">
      <h2>Carrito</h2>

      ${cart.map(p => `
  <div class="item">

    <div class="item-left">
      <div class="item-name">${p.nombre}</div>
      <div class="item-unit">$${p.precio} c/u</div>
    </div>

    <div class="item-center">
      <button onclick="window.restar(${p.id})">−</button>
      <span>${p.cantidad}</span>
      <button onclick="window.sumar(${p.id})">+</button>
    </div>

    <div class="item-right">
      $${p.precio * p.cantidad}
    </div>

    <button class="delete" onclick="window.eliminar(${p.id})">✕</button>

  </div>
`).join("")}

      <div class="cart-summary">
  <div>
    <span>Subtotal</span>
    <span>$${getTotal()}</span>
  </div>
  <div>
    <span>Envío</span>
    <span>$${getEnvio()}</span>
  </div>
  <div class="total">
    <span>Total</span>
    <span>$${getTotal() + getEnvio()}</span>
  </div>
    </div>
      ${cart.length > 0 ? `<button onclick="window.vaciar()">Vaciar carrito</button>` : ""}

      <input id="nombre" placeholder="Nombre" value="${cliente.nombre || ""}">
      <input id="dir" placeholder="Dirección" value="${cliente.direccion || ""}">
      <input id="tel" placeholder="Teléfono" value="${cliente.telefono || ""}">

      <button class="btn-primary" onclick="window.wp()">Finalizar por WhatsApp</button>
      <button class="btn-secondary" onclick="window.vaciar()">Vaciar carrito</button>
      <button onclick="window.closeCart()">Cerrar</button>
    </div>
  `;
}