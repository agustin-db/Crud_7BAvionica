const form = document.querySelector('#form-pais');
const idInput = document.querySelector('#pais-id');
const descripcionInput = document.querySelector('#pais-descripcion');
const lista = document.querySelector('#lista-paises');
const mensaje = document.querySelector('#mensaje');
const cancelar = document.querySelector('#cancelar');
const totalPaises = document.querySelector('#total-paises');
const tituloFormulario = document.querySelector('#titulo-formulario');
const textoGuardar = document.querySelector('#texto-guardar');

function informar(texto, error = false) {
  mensaje.textContent = texto;
  mensaje.className = error ? 'error' : 'ok';
}

function limpiarFormulario() {
  form.reset();
  idInput.value = '';
  cancelar.hidden = true;
  tituloFormulario.textContent = 'Agregar un país';
  textoGuardar.textContent = 'Guardar país';
}

async function solicitar(url, opciones) {
  const respuesta = await fetch(url, opciones);
  if (respuesta.status === 204) return null;
  const datos = await respuesta.json();
  if (!respuesta.ok) throw new Error(datos.error || 'No se pudo completar la operación.');
  return datos;
}

async function cargarPaises() {
  try {
    const paises = await solicitar('/api/paises');
    totalPaises.textContent = paises.length;
    if (paises.length === 0) {
      const filaVacia = document.createElement('tr');
      const celdaVacia = document.createElement('td');
      celdaVacia.colSpan = 3;
      celdaVacia.className = 'sin-resultados';
      celdaVacia.textContent = 'Todavía no hay países cargados. Agregá el primero desde el formulario.';
      filaVacia.append(celdaVacia);
      lista.replaceChildren(filaVacia);
      return;
    }
    lista.replaceChildren(...paises.map((pais) => {
      const fila = document.createElement('tr');
      const id = document.createElement('td');
      const descripcion = document.createElement('td');
      const acciones = document.createElement('td');
      const editar = document.createElement('button');
      const eliminar = document.createElement('button');
      editar.type = 'button';
      eliminar.type = 'button';
      editar.className = 'accion editar';
      eliminar.className = 'accion eliminar';
      id.textContent = pais.pais_id;
      descripcion.textContent = pais.pais_descripcion;
      descripcion.className = 'nombre-pais';
      editar.innerHTML = '<span aria-hidden="true">✎</span> Editar';
      eliminar.innerHTML = '<span aria-hidden="true">×</span> Eliminar';
      editar.addEventListener('click', () => {
        idInput.value = pais.pais_id;
        descripcionInput.value = pais.pais_descripcion;
        cancelar.hidden = false;
        tituloFormulario.textContent = `Editar: ${pais.pais_descripcion}`;
        textoGuardar.textContent = 'Guardar cambios';
        descripcionInput.focus();
      });
      eliminar.addEventListener('click', async () => {
        if (!confirm(`¿Eliminar ${pais.pais_descripcion}?`)) return;
        try {
          await solicitar(`/api/paises/${pais.pais_id}`, { method: 'DELETE' });
          informar('País eliminado.');
          await cargarPaises();
        } catch (error) {
          informar(error.message, true);
        }
      });
      acciones.append(editar, eliminar);
      fila.append(id, descripcion, acciones);
      return fila;
    }));
  } catch (error) {
    totalPaises.textContent = '—';
    informar(`No fue posible leer MySQL: ${error.message}`, true);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const editando = Boolean(idInput.value);
  try {
    await solicitar(editando ? `/api/paises/${idInput.value}` : '/api/paises', {
      method: editando ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pais_descripcion: descripcionInput.value }),
    });
    informar(editando ? 'País actualizado.' : 'País creado.');
    limpiarFormulario();
    await cargarPaises();
  } catch (error) {
    informar(error.message, true);
  }
});

cancelar.addEventListener('click', limpiarFormulario);
cargarPaises();
