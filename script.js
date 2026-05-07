const API_URL = "https://script.google.com/macros/s/AKfycbxY7sOnizt64BWPpGFdm_ha5S_cCP7G1OcD42XrwsEASyoIL4tNjNrHnF6XNTlUSuld0Q/exec";
const TOKEN = "TOKEN_SUPER_SECRETO_2026";
const MAX_CUPOS = 15;

const form = document.getElementById("formulario");
const contador = document.getElementById("contador");
const mensaje = document.getElementById("mensaje");

async function obtener() {
  const res = await fetch(API_URL + "?action=get&token=" + TOKEN);
  return await res.json();
}

async function actualizar() {
  const data = await obtener();

  if (data.error) {
    mensaje.innerText = data.error;
    return;
  }

  contador.innerText = `Cupos disponibles: ${data.disponibles}`;

  if (data.disponibles <= 0) {
    form.style.display = "none";
    mensaje.innerText = "No hay cupos disponibles";
  } else {
    form.style.display = "block";
    mensaje.innerText = "";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const boton = document.getElementById("inscribirse");
  boton.disabled = true;

  const data = {
    nombres: nombres.value,
    apellidos: apellidos.value,
    cedula: cedula.value,
    telefono: telefono.value,
    fechaNacimiento: fechaNacimiento.value
  };

  const res = await fetch(API_URL + "?action=add&token=" + TOKEN, {
    method: "POST",
    body: JSON.stringify(data)
  });

  const result = await res.json();

  if (result.error) {
    Swal.fire("ERROR Número de Cédula", result.error, "error");
  } else {
    Swal.fire("OK", "Inscripción exitosa", "success");
    form.reset();
    actualizar();
  }

  boton.disabled = false;
});

actualizar();