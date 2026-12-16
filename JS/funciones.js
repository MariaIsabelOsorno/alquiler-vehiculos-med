function iniciarSesion(evento) {
  evento.preventDefault();
  var tabla = document.getElementById("tabla-usuarios");
  if (tabla) {
    tabla.style.display = "block";
  }
  alert("Inicio de sesión exitoso. Se muestra el listado de usuarios.");
}

function irARegistro() {
  window.location.href = "registro.html";
}

function enviarContacto(evento) {
  evento.preventDefault();
  alert("Mensaje de contacto enviado.");
}

function registrarUsuario(evento) {
  evento.preventDefault();
  var clave = document.getElementById("clave").value;
  var confirmar = document.getElementById("confirmar_clave").value;
  if (clave !== confirmar) {
    alert("Las contraseñas no coinciden.");
    return;
  }
  alert("Registro guardado correctamente.");
}