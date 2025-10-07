const form = document.querySelector(".contacto-form form");
form.addEventListener("submit", (Event) => {
  Event.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const descripcion = document.getElementById("descripcion").value;
  console.log("nombre:", descripcion);
  console.log("Descripcion:", descripcion);
  console.log("correo:", email);
  alert(
    "Hola" +
      nombre +
      ",su correo" +
      email +
      "y su motivo de contacto es: \n" +
      descripcion
  );
});
