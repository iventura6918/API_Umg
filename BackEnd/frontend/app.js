document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.querySelector("#usuario").value;
    const contrasena = document.querySelector("#password").value;

    try {
      const response = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre, contrasena }),
      });

      if (response.ok) {
        const data = await response.json();
        alert(`Bienvenido a Safe Tech, ${data.nombre}!`);
        window.location.href = "menu.html";
      } else {
        alert("Credenciales incorrectas o usuario no encontrado.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error de conexión con el servidor.");
    }
  });
});




document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('clienteForm');
  const msg = document.getElementById('msg');
  const btnClear = document.getElementById('btnClear');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessage();

  
    const nitCliente = document.getElementById('nitCliente').value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const observacion = document.getElementById('observacion').value.trim();

    if (!nombre || !nitCliente) {
      showMessage('Por favor completa NIT y Nombre.', 'error');
      return;
    }

    const payload = {
      // idCliente
      nitCliente,
      nombre,
      direccion,
      telefono: telefono ? Number(telefono) : null,
      email,
      observacion
    };

    try {
      const response = await fetch('http://localhost:8080/cliente', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        showMessage('Cliente creado correctamente (ID: ' + (data.idCliente ?? '') + ')', 'success');
        form.reset();
      } else {
        let text = await response.text();
        try { text = JSON.parse(text).mensaje ?? JSON.parse(text).message ?? text; } catch(e){ }
        showMessage('Error al crear cliente: ' + (text || response.status), 'error');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      showMessage('Error de conexión con el servidor.', 'error');
    }
  });

  btnClear.addEventListener('click', () => {
    form.reset();
    clearMessage();
  });

  function showMessage(text, type='success') {
    msg.textContent = text;
    msg.className = 'message ' + (type === 'error' ? 'error' : 'success');
    msg.style.display = 'block';
  }

  function clearMessage() {
    msg.textContent = '';
    msg.className = 'message';
    msg.style.display = 'none';
  }
});

