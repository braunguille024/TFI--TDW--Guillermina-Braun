// FORMULARIO DE CONTACTO
const formulario = document.querySelector(".formulario-contacto");
const confirmacion = document.querySelector("#mensaje-confirmacion");

// Cuando hago clic en el boton Enviar
formulario.addEventListener("submit", (evento) => {

    // Evito que la pagina se recargue
    evento.preventDefault();

    // Obtengo los datos de los campos
    const nombre = formulario.querySelector("#nombre").value;
    const email = formulario.querySelector("#email").value;
    const telefono = formulario.querySelector("#telefono").value;
    const mensaje = formulario.querySelector("#mensaje").value;

    // Compruebo si los campos estan completos
    if (nombre !== "" && email !== "" && telefono !== "" && mensaje !== "") {

        // Muestro el mensaje de confirmacion
        confirmacion.classList.remove("d-none");

        // Limpio los campos
        formulario.reset();

    } else {
        // Aviso que faltan completar campos
        alert("Por favor, completá todos los campos.");
    }

});
