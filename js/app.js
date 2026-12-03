
document.addEventListener("DOMContentLoaded", function() {

    const formulario = document.getElementById("formularioVotacion");

    if (!formulario) return;

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const disco = document.querySelector('input[name="disco"]:checked');
        const nombre = document.getElementById("nombre").value;
        const mensaje = document.getElementById("mensaje");

        if (!disco) {
            mensaje.textContent = "Por favor, elegí un disco.";
            return;
        }

        mensaje.textContent = "¡Gracias " + nombre +
            "! Tu voto por " + disco.value + " fue recibido.";

        formulario.reset();

    });

});
