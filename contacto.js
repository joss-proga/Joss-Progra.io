
const form = document.getElementById("formContacto");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const tema = document.getElementById("tema");
const mensaje = document.getElementById("mensaje");
const acepto = document.getElementById("acepto");

const estado = document.getElementById("estado");
const contador = document.getElementById("contador");

// Validaciones de formato
const nombreRx = /^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ ]{2,50}$/;
const correoRx = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

// Patrones que no deben aparecer en el mensaje
const bloqueos = [
    /contraseña|password|número de tarjeta|cuenta bancaria|NIP|CURP|NSS/i,
    /https?:\/\/|www\./i,
    /<\s*script|javascript:/i,
    /\b(amenaza|insulto)\b/i
];

// Palabras relacionadas con el proyecto
const temaPermitido =
/parque|ehécatl|ehecatl|residuos|basura|ambiente|ambiental|ecológico|ecologico|proyecto|naturaleza|fauna|flora|limpieza|reciclaje|actividad|página|pagina|sugerencia|árbol|arbol/i;


// Mostrar errores
function mostrarError(campo, id, texto) {

    document.getElementById(id).textContent = texto;

    campo.classList.toggle("invalido", Boolean(texto));

    campo.setAttribute(
        "aria-invalid",
        texto ? "true" : "false"
    );
}


// Validar todos los campos
function validarFormulario() {

    let valido = true;
    let valor;
    let error;

    // NOMBRE
    valor = nombre.value.trim();
    error = "";

    if (!valor) {
        error = "El nombre es obligatorio.";
    }
    else if (!nombreRx.test(valor)) {
        error = "Usa solamente letras y espacios (2 a 50 caracteres).";
    }

    mostrarError(nombre, "error-nombre", error);
    valido = valido && !error;


    // CORREO
    valor = correo.value.trim();
    error = "";

    if (!valor) {
        error = "El correo es obligatorio.";
    }
    else if (valor.length > 100 || !correoRx.test(valor)) {
        error = "Escribe un correo electrónico válido.";
    }

    mostrarError(correo, "error-correo", error);
    valido = valido && !error;


    // MOTIVO
    error = tema.value
        ? ""
        : "Selecciona el motivo del mensaje.";

    mostrarError(tema, "error-tema", error);
    valido = valido && !error;


    // MENSAJE
    valor = mensaje.value.trim();
    error = "";

    if (valor.length < 20) {
        error = "Escribe al menos 20 caracteres.";
    }
    else if (valor.length > 600) {
        error = "No superes los 600 caracteres.";
    }
    else if (bloqueos.some(rx => rx.test(valor))) {
        error = "No se permiten enlaces, código ni datos privados.";
    }
    else if (!temaPermitido.test(valor)) {
        error = "El mensaje debe relacionarse con el parque, el ambiente o el proyecto.";
    }

    mostrarError(mensaje, "error-mensaje", error);
    valido = valido && !error;


    // CONFIRMACIÓN
    error = acepto.checked
        ? ""
        : "Debes aceptar la confirmación de privacidad y respeto.";

    document.getElementById("error-acepto").textContent = error;

    valido = valido && !error;

    return valido;
}


// Contador de caracteres
mensaje.addEventListener("input", () => {

    contador.textContent = mensaje.value.length;

});


// Limpiar el aviso al modificar los campos
form.querySelectorAll("input, select, textarea").forEach(campo => {

    campo.addEventListener("input", () => {
        estado.className = "estado";
        estado.textContent = "";
    });

});


// Enviar formulario para validación
form.addEventListener("submit", function(evento) {

    evento.preventDefault();

    if (!validarFormulario()) {

        estado.className = "estado bad";

        estado.textContent =
            "Hay errores en el formulario. Revisa los campos marcados.";

        form.querySelector(".invalido")?.focus();

        return;
    }

    estado.className = "estado ok";

    estado.textContent =
        "¡Formulario validado! Los datos cumplen las reglas básicas. Esta demostración todavía no envía ni almacena el mensaje; necesita conectarse a un servidor seguro.";

});


// Botón para limpiar
form.addEventListener("reset", () => {

    setTimeout(() => {

        document.querySelectorAll(".error").forEach(error => {
            error.textContent = "";
        });

        document.querySelectorAll(".invalido").forEach(campo => {

            campo.classList.remove("invalido");
            campo.removeAttribute("aria-invalid");

        });

        contador.textContent = "0";

        estado.className = "estado";
        estado.textContent = "";

    }, 0);

});
