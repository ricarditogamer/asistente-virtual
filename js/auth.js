// =====================================================
// AUTH.JS - Sistema simple de login y registro en localStorage
// =====================================================

console.log("AUTH.JS CARGADO");
var auth_loaded = true;

// ------------------------------------
// 1. Obtener usuarios guardados
// ------------------------------------
function getUsers() {
  return JSON.parse(localStorage.getItem("mpc_users") || "[]");
}

// ------------------------------------
// 2. Guardar usuarios
// ------------------------------------
function saveUsers(lista) {
  localStorage.setItem("mpc_users", JSON.stringify(lista));
}

// ------------------------------------
// 3. Registrar usuario nuevo
// ------------------------------------
function registerUser(user) {
  const users = getUsers();

  // prevenir repetidos
  if (users.some(u => u.correo === user.correo)) {
    return { success: false, message: "El correo ya está registrado." };
  }

  users.push(user);
  saveUsers(users);

  return { success: true };
}

// ------------------------------------
// 4. Iniciar sesión
// ------------------------------------
function auth_login(correo, password) {
  const users = getUsers();

  const encontrado = users.find(u =>
    u.correo === correo && u.password === password
  );

  if (!encontrado) {
    return { success: false };
  }

  // Guardar sesión actual
  localStorage.setItem("mpc_session", JSON.stringify({
    correo: encontrado.correo,
    nombre: encontrado.nombre
  }));

  return { success: true };
}

// ------------------------------------
// 5. Obtener sesión activa
// ------------------------------------
function auth_getSession() {
  return JSON.parse(localStorage.getItem("mpc_session") || "null");
}

// ------------------------------------
// 6. Cerrar sesión
// ------------------------------------
function auth_logout() {
  localStorage.removeItem("mpc_session");
}

// ------------------------------------
// 7. Crear admin por defecto (opcional)
// ------------------------------------
function ensureDefaultAdmin() {
  const users = getUsers();
  if (!users.some(u => u.correo === "admin@mpc.com")) {
    users.push({
      nombre: "Administrador",
      correo: "admin@mpc.com",
      password: "1234",
      genero: "N/A",
      cumpleaños: "N/A"
    });
    saveUsers(users);
  }
}

ensureDefaultAdmin();
