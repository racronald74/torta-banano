// Buscamos en el HTML el boton que tiene id="boton-tema"
const botonTema = document.querySelector("#boton-tema");

// Cuando el usuario hace clic en el boton, se ejecuta esta funcion
botonTema.addEventListener("click", function () {
  // Agrega la clase "oscuro" si no existe, o la quita si ya existe
  document.body.classList.toggle("oscuro");

  // Revisamos si el body tiene activado el modo oscuro
  const modoOscuroActivo = document.body.classList.contains("oscuro");

  // Cambiamos el texto del boton segun el modo actual
  if (modoOscuroActivo) {
    botonTema.textContent = "Modo claro";
  } else {
    botonTema.textContent = "Modo oscuro";
  }
});
