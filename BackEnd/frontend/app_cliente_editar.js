document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('editarForm');
  const msg = document.getElementById('msg');
  const btnCancelar = document.getElementById('btnCancelar');

 
  const params = new URLSearchParams(window.location.search);
  const idCliente = params.get('id');

  if (!idCliente) {
    showMessage('No se especificó un cliente para editar.', 'error');
    return;
  }


  async function cargarCliente() {
    try {
      const response = await fetch(`http://localhost:8080/cliente/${idCliente}`);
      if (!response.ok) throw new Error('No se pudo obtener el cliente.');

      const data = await response.json();
      const c = data.Cliente || data; // depende de tu backend

      document.getElementById('idCliente').value = c.idCliente ?? '';
      document.getElementById('nitCliente').value = c.nitCliente ?? '';
      document.getElementById('nombre').value = c.nombre ?? '';
      document.getElementById('direccion').value = c.direccion ?? '';
      document.getElementById('telefono').value = c.telefono ?? '';
      document.getElementById('email').value = c.email ?? '';
      document.getElementById('observacion').value = c.observacion ?? '';

      showMessage('Datos del cliente cargados correctamente.', 'success');
    } catch (err) {
      console.error(err);
      showMessage('Error al cargar el cliente.', 'error');
    }
  }


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessage();

    const payload = {
      idCliente: Number(document.getElementById('idCliente').value),
      nitCliente: document.getElementById('nitCliente').value.trim(),
      nombre: document.getElementById('nombre').value.trim(),
      direccion: document.getElementById('direccion').value.trim(),
      telefono: Number(document.getElementById('telefono').value),
      email: document.getElementById('email').value.trim(),
      observacion: document.getElementById('observacion').value.trim(),
    };

    try {
      const response = await fetch(`http://localhost:8080/cliente/${idCliente}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        showMessage('Cliente actualizado correctamente.', 'success');
      } else {
        showMessage('Error al actualizar cliente: ' + response.status, 'error');
      }
    } catch (err) {
      console.error(err);
      showMessage('Error de conexión con el servidor.', 'error');
    }
  });

  btnCancelar.addEventListener('click', () => {
    window.location.href = 'clientes.html';
  });

  function showMessage(text, type = 'success') {
    msg.textContent = text;
    msg.className = 'message ' + (type === 'error' ? 'error' : 'success');
    msg.style.display = 'block';
  }

  function clearMessage() {
    msg.textContent = '';
    msg.className = 'message';
    msg.style.display = 'none';
  }

  cargarCliente();
});
