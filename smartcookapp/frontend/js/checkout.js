import { cart, getTotal, getEnvio, clearCart } from "./cart.js";

export function pagarWP() {

  const nombreInput = document.getElementById("nombre")?.value;
  const direccionInput = document.getElementById("dir")?.value;
  const telefonoInput = document.getElementById("tel")?.value;

  const nombre = nombreInput || "No indicado";
  const direccion = direccionInput || "No indicada";
  const telefono = telefonoInput || "No indicado";

  localStorage.setItem("cliente", JSON.stringify({
    nombre,
    direccion,
    telefono
  }));

  if (document.getElementById("dir") && (!direccionInput || !telefonoInput)) {
    alert("Por favor completá dirección y teléfono");
    return;
  }

  let msg = "Hola! Quiero hacer este pedido:%0A%0A";
  msg += "🛒 Pedido SmartCook%0A%0A";

  cart.forEach(p => {
    msg += `- ${p.nombre} x${p.cantidad} → $${p.precio * p.cantidad}%0A`;
  });

  msg += "%0A";
  msg += `Subtotal: $${getTotal()}%0A`;
  msg += `Envío: $${getEnvio()}%0A`;
  msg += `Total: $${getTotal() + getEnvio()}%0A%0A`;

  msg += `👤 Nombre: ${nombre}%0A`;
  msg += `📍 Dirección: ${direccion}%0A`;
  msg += `📞 Teléfono: ${telefono}%0A%0A`;

  msg += `🕒 Pedido realizado: ${new Date().toLocaleString()}%0A`;

  msg += "Gracias!";

  window.open("https://wa.me/5492227619113?text=" + msg);

  clearCart();
}
export function pagarMP() {
  alert("Mercado Pago se integra en el siguiente paso");
}