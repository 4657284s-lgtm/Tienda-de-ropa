// =============================
// FORMULARIO DE CONTACTO
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContacto");

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const inputs = form.querySelectorAll("input, textarea");
      const nombre = inputs[0].value.trim();
      const correo = inputs[1].value.trim();
      const mensaje = inputs[2].value.trim();

      if (!nombre || !correo || !mensaje) {
        alert("⚠️ Por favor completa todos los campos.");
        return;
      }

      if (!correo.includes("@")) {
        alert("⚠️ Por favor ingresa un correo válido con '@'.");
        return;
      }

      alert("✅ Tu mensaje ha sido enviado con éxito. Gracias por contactarnos.");
      form.reset();
    });
  }

  // =============================
  // MENÚ RESPONSIVE (MÓVIL) - OVERLAY FULLSCREEN
  // =============================
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('header nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active'); // rayitas ↔ X
      nav.classList.toggle('active');        // mostrar/ocultar overlay
    });
  }

  // =============================
  // SUBMENÚ MÓVIL (tocar para desplegar)
  // =============================
  const submenuItems = document.querySelectorAll('nav li.submenu > a');

  submenuItems.forEach(link => {
    link.addEventListener('click', e => {
      const parentLi = link.parentElement;
      const submenu = parentLi.querySelector('ul');

      // Solo en móviles
      if (window.innerWidth <= 768 && submenu) {
        e.preventDefault();
        // alternar clase active para que CSS maneje display
        parentLi.classList.toggle('active');
      }
    });
  });
});

// =============================
// CARRITO DE COMPRAS
// =============================
let carrito = [];
const carritoContainer = document.getElementById("carrito-items");
const totalElement = document.getElementById("carrito-total");

function renderCarrito() {
  if (!carritoContainer || !totalElement) return;

  carritoContainer.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    total += item.precio;

    const div = document.createElement("div");
    div.classList.add("carrito-item");
    div.innerHTML = `
      <span>${item.nombre} - $${item.precio.toFixed(2)}</span>
      <button onclick="eliminarDelCarrito(${index})">❌</button>
    `;
    carritoContainer.appendChild(div);
  });

  totalElement.textContent = "Total: $" + total.toFixed(2);
}

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  renderCarrito();
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  renderCarrito();
}

function vaciarCarrito() {
  carrito = [];
  renderCarrito();
}

function confirmarCompra() {
  if (carrito.length === 0) {
    alert("⚠️ Tu carrito está vacío.");
    return;
  }
  alert("✅ ¡Gracias por tu compra! Tu pedido ha sido confirmado.");
  vaciarCarrito();
}
