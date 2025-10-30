document.addEventListener('DOMContentLoaded', async () => {
  const tabla = document.getElementById('tablaClientes').querySelector('tbody');
  const msg = document.getElementById('msg');
  const btnRefrescar = document.getElementById('btnRefrescar');

  async function cargarClientes() {
    tabla.innerHTML = '';
    showMessage('Cargando clientes...', 'info');

    try {
      const response = await fetch('http://localhost:8080/cliente', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.ok) {
        const data = await response.json();
        const clientes = data.Clientes || [];

        if (clientes.length === 0) {
          showMessage('No hay clientes registrados.', 'info');
        } else {
          showMessage('Clientes cargados correctamente.', 'success');
        }

        clientes.forEach(c => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${c.idCliente ?? ''}</td>
            <td>${c.nitCliente ?? ''}</td>
            <td>${c.nombre ?? ''}</td>
            <td>${c.direccion ?? ''}</td>
            <td>${c.telefono ?? ''}</td>
            <td>${c.email ?? ''}</td>
            <td>${c.observacion ?? ''}</td>
          `;
          tabla.appendChild(tr);
        });

      } else {
        showMessage('Error al obtener clientes: ' + response.status, 'error');
      }
    } catch (err) {
      console.error(err);
      showMessage('Error de conexión con el servidor.', 'error');
    }
  }

  btnRefrescar.addEventListener('click', cargarClientes);

  function showMessage(text, type = 'success') {
    msg.textContent = text;
    msg.className = 'message ' + type;
    msg.style.display = 'block';
  }


  cargarClientes();
});
