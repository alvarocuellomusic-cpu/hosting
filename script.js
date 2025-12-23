document.addEventListener("DOMContentLoaded", () => {

  /* Año dinámico */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Formulario */
  const form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Capturar datos del formulario
      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const idea = document.getElementById("idea").value;

      // Crear el mensaje para WhatsApp
      let mensaje = `*Nombre:* ${nombre}%0A*Correo:* ${correo}%0A*Idea:* ${idea}`;

      // Enlace de WhatsApp (reemplazar 'TUNUMERO' con tu número de teléfono)
      const numeroWhatsApp = "573116715262"; // Reemplaza este número con tu número de WhatsApp
      const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;

      // Redirigir al usuario a WhatsApp
      window.open(url, "_blank");

      // Alerta de agradecimiento
      alert("Gracias por tu mensaje. Te contactaremos pronto.");

      // Resetear el formulario
      form.reset();
    });
  }

  /* =========================
     CARRITO
  ========================== */

  let carrito = [];

  const listaCarrito = document.getElementById("lista-carrito");
  const totalCarrito = document.getElementById("total-carrito");
  const btnWhatsapp = document.getElementById("btn-whatsapp");

  /* Agregar servicio */
  window.agregarAlCarrito = function (servicio, precio) {
    carrito.push({ servicio, precio });
    renderCarrito(); // Llamar a la función para renderizar el carrito
  };

  /* Eliminar servicio */
  window.eliminarDelCarrito = function (index) {
    carrito.splice(index, 1);
    renderCarrito(); // Llamar a la función para renderizar el carrito después de eliminar un item
  };

  /* Renderizar carrito */
  function renderCarrito() {
    listaCarrito.innerHTML = "";
    let total = 0;

    if (carrito.length === 0) {
      listaCarrito.innerHTML = `<li>Tu carrito está vacío.</li>`;
      totalCarrito.textContent = "0";
      return;
    }

    carrito.forEach((item, index) => {
      total += item.precio;

      const li = document.createElement("li");
      li.innerHTML = `
        ${item.servicio} - $${item.precio.toLocaleString("es-CO")}
        <button onclick="eliminarDelCarrito(${index})">❌</button>
      `;
      listaCarrito.appendChild(li);
    });

    totalCarrito.textContent = total.toLocaleString("es-CO");
  }

document.addEventListener("DOMContentLoaded", () => {

  /* Año dinámico */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Formulario */
  const form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Capturar datos del formulario
      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const idea = document.getElementById("idea").value;

      // Crear el mensaje para WhatsApp
      let mensaje = `*Nombre:* ${nombre}%0A*Correo:* ${correo}%0A*Idea:* ${idea}`;

      // Enlace de WhatsApp (reemplazar 'TUNUMERO' con tu número de teléfono)
      const numeroWhatsApp = "573116715262"; // Reemplaza este número con tu número de WhatsApp
      const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;

      // Redirigir al usuario a WhatsApp
      window.open(url, "_blank");

      // Alerta de agradecimiento
      alert("Gracias por tu mensaje. Te contactaremos pronto.");

      // Resetear el formulario
      form.reset();
    });
  }
});

  /* =========================
     WHATSAPP
  ========================== */

  btnWhatsapp.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío");
      return;
    }

    let mensaje = "Hola, quiero realizar la siguiente reserva:%0A%0A";
    let total = 0;

    carrito.forEach(item => {
      mensaje += `• ${item.servicio} - $${item.precio.toLocaleString("es-CO")}%0A`;
      total += item.precio;
    });

    mensaje += `%0A*Total:* $${total.toLocaleString("es-CO")}`;

    /* ✅ TU WHATSAPP */
    const numeroWhatsApp = "573116715262"; // Reemplaza este número con tu número de WhatsApp

    const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
    window.open(url, "_blank");
  });

});
