import { productos } from "./products.js";
import { addToCart } from "./cart.js";
import { renderCards, renderCart } from "./ui.js";
import { pagarWP, pagarMP } from "./checkout.js";
import { removeFromCart, deleteItem } from "./cart.js";
import { cart, clearCart } from "./cart.js";

// render inicial
renderCards();

window.buyNow = (i) => {
  const producto = productos[i];

  if (!producto || producto.stock <= 0) return;

  clearCart(); // 👈 ESTA es la forma correcta

  addToCart(producto);

  pagarWP();
};

// funciones globales (para botones HTML)
window.add = (i) => {
  addToCart(productos[i]);
  document.getElementById("count").innerText++;
  renderCards();
  updateCartCount();
};

window.openCart = () => {
  renderCart();
};

window.closeCart = () => {
  document.getElementById("modal").style.display = "none";
};

window.wp = pagarWP;
window.mp = pagarMP;

// UI
window.scrollToId = (id) => {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
};

window.toggleMenu = () => {
  document.getElementById("menu").classList.toggle("active");
};

window.toggleDark = () => {
  document.body.classList.toggle("dark");
};

window.sumar = (id) => {
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    console.log("Producto no encontrado", id);
    return;
  }

  if (producto.stock <= 0) {
    console.log("Sin stock");
    return;
  }

  addToCart(producto);
  renderCart();
  updateCartCount();
  renderCards();
};

window.restar = (id) => {
  removeFromCart(id);
  renderCart();
  document.getElementById("count").innerText = cart.reduce((acc, p) => acc + p.cantidad, 0);
  updateCartCount();
};

window.eliminar = (id) => {
  deleteItem(id);
  renderCart();
  document.getElementById("count").innerText = cart.reduce((acc, p) => acc + p.cantidad, 0);
  updateCartCount();
};
window.vaciar = () => {
  clearCart();
  renderCart();
  updateCartCount();
};
function updateCartCount() {
  const total = cart.reduce((acc, p) => acc + p.cantidad, 0);
  document.getElementById("count").innerText = total;
}