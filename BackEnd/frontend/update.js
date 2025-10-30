document.addEventListener('DOMContentLoaded', () => {
  const buscarForm = document.getElementById('buscarForm');
  const updateForm = document.getElementById('updateForm');
  const msg = document.getElementById('msg');

  buscarForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('idBuscar').value.trim();

    if (!id) {
      showMessage("Debe ingresar un ID válido.", "error");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/cliente/${id}`);
      if (response.ok) {
        const data = await response.json();

        document.getElementById('idCliente').value = data.idCliente;
        document.getElementById('nitCliente').value = data.nitCliente;
        document.getElementById('nombre').value = data.nombre;
        document.getElementById('direccion').value = data.direccion;
        document.getElementById('telefono').value = data.telefono;
        document.getElementById('email').value = data.email;
        document.getElementById('observacion').value = data.observacion;

        updateForm.style.display = 'block';
        showMessage("Cliente encontrado.", "success");
      } else {
        showMessage("Cliente no encontrado.", "error");
        updateForm.style.display = 'none';
      }
    } catch (err) {
      showMessage("Error de conexión con el servidor.", "error");
    }
  });

  updateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idCliente = document.getElementById('idCliente').value;

    const payload = {
      idCliente: Number(idCliente),
      nitCliente: document.getElementById('nitCliente').value.trim(),
      nombre: document.getElementById('nombre').value.trim(),
      direccion: document.getElementById('direccion').value.trim(),
      telefono: Number(document.getElementById('telefono').value),
      email: document.getElementById('email').value.trim(),
      observacion: document.getElementById('observacion').value.trim()
    };

    try {
      const response = await fetch(`http://localhost:8080/cliente/${idCliente}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        showMessage("Cliente actualizado correctamente.", "success");
      } else {
        showMessage("No se pudo actualizar el cliente.", "error");
      }
    } catch (err) {
      showMessage("Error de conexión con el servidor.", "error");
    }
  });

  document.getElementById('btnClear').addEventListener('click', () => {
    updateForm.reset();
    showMessage("");
  });

  function showMessage(text, type='success') {
    msg.textContent = text;
    msg.className = 'message ' + (type === 'error' ? 'error' : 'success');
  }
});
