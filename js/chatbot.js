console.log("Chatbot cargado correctamente");

// Esperar DOM
document.addEventListener("DOMContentLoaded", () => {

  const input = document.querySelector(".input-area input");
  const sendBtn = document.getElementById("btnSend");
  const messagesDiv = document.getElementById("messages");
  const clearChatBtn = document.getElementById("clearChatBtn");
  const quickButtons = document.getElementById("quickButtons");

  // MODAL limpiar chat
  const modal = document.getElementById("modalConfirm");
  const modalYes = document.getElementById("modalYes");
  const modalNo = document.getElementById("modalNo");

  // Modal perfil
  const modalPerfil = document.getElementById("modalPerfil");
  const btnPerfil = document.getElementById("btnPerfil");
  const pfClose = document.getElementById("pf_close");
  const pfLogout = document.getElementById("pf_logout");

  // ---- Función agregar mensaje ----
  function agregarMensaje(texto, tipo = "bot") {
    const msg = document.createElement("div");
    msg.className = `message ${tipo}`;
    msg.innerHTML = `<p>${texto}</p>`;
    messagesDiv.appendChild(msg);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  // ---- Respuestas ----
  const respuestas = [
    { keywords: ["quienes somos", "que son", "que es mpc"], answer: "🏢 Somos una empresa especializada en certificación eléctrica." },
    { keywords: ["hola", "holi", "que tal"], answer: "Holaa, estoy aqui para atender tus dudas, dime ¿cual tienes? 😁" },
    { keywords: ["servicios", "dedican"], answer: "📋 Ofrecemos certificaciones, puestas a tierra, aislamiento y termografía." },
    { keywords: ["quien eres"], answer: "Soy tu guia espiritual, es broma, soy tu asistente virtual, cualquier duda que tengas te la respondere con gusto 😉" },
    { keywords: ["que?"], answer: "so🤣" },
    { keywords: ["proceso"], answer: "Es muy sencillo, presiona el boton de 'Deseo una visita tecnica', llenas los datos y nos pondremos en contacto contigo 🤗" },
    { keywords: ["cotizacion", "cotización"], answer: "💰 WhatsApp: 998 125 725\nEmail: mpc.energia@gmail.com" }
  ];

  // ---- Formulario Visita ----
function mostrarFormularioVisita() {

  const contenedor = document.createElement("div");
  contenedor.className = "message bot";

  contenedor.innerHTML = `
    <div class="formulario-visita">
      <p><strong>🧾 Solicitud de visita técnica</strong></p>

      <label>Nombre / Empresa:</label>
      <input type="text" id="formNombre">

      <label>Teléfono:</label>
      <input type="text" id="formTelefono">

      <label>Correo:</label>
      <input type="email" id="formCorreo">

      <label>Ubicación:</label>
      <input type="text" id="formUbicacion">

      <label>Servicio requerido:</label>
      <input type="text" id="formServicio">

      <button id="btnEnviarFormulario" class="btn-form">Enviar</button>
    </div>
  `;

  messagesDiv.appendChild(contenedor);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;

  contenedor.querySelector("#btnEnviarFormulario").addEventListener("click", () => {

    const empresa   = document.getElementById("formNombre").value;
    const telefono  = document.getElementById("formTelefono").value;
    const correo    = document.getElementById("formCorreo").value;
    const ubicacion = document.getElementById("formUbicacion").value;
    const servicio  = document.getElementById("formServicio").value;

    const formData = new FormData();
    formData.append("empresa", empresa);
    formData.append("telefono", telefono);
    formData.append("correo", correo);
    formData.append("ubicacion", ubicacion);
    formData.append("servicio", servicio);

    fetch("../backend/enviarCorreo.php", {
      method: "POST",
      body: formData
    })
    .then(r => r.json())
    .then(d => {
      if (d.sent) {
        agregarMensaje("📩 Datos enviados correctamente.", "bot");
      } else {
        agregarMensaje("❌ Ocurrió un error, inténtalo de nuevo.", "bot");
      }
      contenedor.remove();
    })
    .catch(() => agregarMensaje("⚠ Error de red.", "bot"));
  });
}

  // ---- Responder ----
  function responder(texto) {
    const t = texto.toLowerCase();

    if (t.includes("visita")) {
      mostrarFormularioVisita();
      return;
    }

    for (let r of respuestas) {
      if (r.keywords.some(k => t.includes(k))) {
        agregarMensaje(r.answer, "bot");
        return;
      }
    }

    agregarMensaje("No entendí tu consulta, ¿podrías reformularla?", "bot");
  }

  // ---- Enviar mensaje ----
  sendBtn.addEventListener("click", () => {
    const txt = input.value.trim();
    if (!txt) return;
    agregarMensaje(txt, "user");
    responder(txt);
    input.value = "";
  });

  input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendBtn.click();
  });
  
  // ---- Botones rápidos ----
  quickButtons.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const texto = e.target.dataset.question;
      agregarMensaje(texto, "user");
      responder(texto);
    }
  });
  
  // ---- Limpiar Chat ----
  clearChatBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    modal.style.display = "flex";
  });

  modalYes.addEventListener("click", () => {
    messagesDiv.innerHTML = "";
    agregarMensaje("👋 ¡Hola! ¿Qué consulta tienes hoy?", "bot");
    modal.classList.add("hidden");
    modal.style.display = "none";
  });

  modalNo.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.style.display = "none";
  });

  // ---- Perfil ----
  btnPerfil.addEventListener("click", () => {
    const s = auth_getSession();
    const users = getUsers();
    const user = users.find(u => u.correo === s.correo);

    document.getElementById("pf_nombre").textContent = user.nombre;
    document.getElementById("pf_correo").textContent = user.correo;
    document.getElementById("pf_cumple").textContent = user.cumpleaños || "—";
    document.getElementById("pf_gender").textContent = user.genero || "—";

    modalPerfil.classList.remove("hidden");
    modalPerfil.style.display = "flex";
  });

  pfClose.addEventListener("click", () => {
    modalPerfil.classList.add("hidden");
    modalPerfil.style.display = "none";
  });

  // ---- Botón cerrar sesión en sidebar ----
const btnCerrarSesion = document.getElementById("btnCerrarSesionSidebar");
btnCerrarSesion.addEventListener("click", () => {
  auth_logout();
  location.href = "../login/login.html";
});

  pfLogout.addEventListener("click", () => {
  auth_logout();
  location.href = "../login/login.html"; 
});


  // Mensaje inicial
  agregarMensaje("👋 ¡Hola! ¿Qué consulta tienes hoy?", "bot");

});
