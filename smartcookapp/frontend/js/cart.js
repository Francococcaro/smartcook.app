export let cart = [];

export function addToCart(producto) {
  const existing = cart.find(p => p.id === producto.id);

  if (existing) {
    existing.cantidad++;
  } else {
    cart.push({ ...producto, cantidad: 1 });
  }

  producto.stock--;
}

export function removeFromCart(id) {
  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.cantidad--;

  if (item.cantidad <= 0) {
    cart = cart.filter(p => p.id !== id);
  }
}

export function deleteItem(id) {
  cart = cart.filter(p => p.id !== id);
}

export function getTotal() {
  return cart.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
}

export function getEnvio() {
  return getTotal() > 10000 ? 0 : 800;
}

export function clearCart() {
  cart = [];
}