const API_URL = "https://script.google.com/macros/s/AKfycbxY7sOnizt64BWPpGFdm_ha5S_cCP7G1OcD42XrwsEASyoIL4tNjNrHnF6XNTlUSuld0Q/exec";
const TOKEN = "TOKEN_SUPER_SECRETO_2026";

let datos = [];

window.addEventListener("DOMContentLoaded", () => {
  const auth = sessionStorage.getItem("auth");

  if (auth === "true") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("panel").style.display = "block";
    cargar();
  }
});

function login() {
  if (user.value === "admin" && pass.value === "C1ervo3@1") {
    sessionStorage.setItem("auth", "true");
    location.reload();
  } else {
    Swal.fire("ERROR", "Datos Incorrectos", "error");
    // alert("Incorrecto");
  }
}

function logout() {
  sessionStorage.removeItem("auth");
  location.href = "index.html";
}

async function cargar() {
  const res = await fetch(API_URL + "?action=get&token=" + TOKEN);
  const data = await res.json();

  datos = data.inscritos || [];
  render();
}

function render() {
  tabla.innerHTML = "";

  datos.forEach(d => {
    tabla.innerHTML += `
      <tr>
        <td>${d.Nombres}</td>
        <td>${d.Apellidos}</td>
        <td>${d.Cédula}</td>
        <td>${d.Teléfono}</td>
        <td><button onclick="eliminar('${d.ID}')">X</button></td>
      </tr>
    `;
  });
}

async function eliminar(id) {
  await fetch(API_URL + "?action=delete&token=" + TOKEN, {
    method: "POST",
    body: JSON.stringify({ id })
  });

  cargar();
}

function descargar() {
  if (!datos.length) return;

  let ws_data = [["Nombres","Apellidos","Cédula","Teléfono"]];

  datos.forEach(d => {
    ws_data.push([d.Nombres, d.Apellidos, d.Cédula, d.Teléfono]);
  });

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(ws_data);

  XLSX.utils.book_append_sheet(wb, ws, "Inscritos");
  XLSX.writeFile(wb, "inscritos.xlsx");
}