AOS.init();

//  PREGUNTAS
let preguntas = [
    {
        pregunta: "¿Cuál es el nombre del fontanero más famoso de los videojuegos?",
        opciones: ["Luigi", "Mario", "Wario"],
        correcta: 1
    },
    {
        pregunta: "¿En qué juego debes completar líneas con bloques?",
        opciones: ["Pac-Man", "Minecraft", "Tetris"],
        correcta: 2
    },
    {
        pregunta: "¿Cómo se llama el erizo azul de SEGA?",
        opciones: ["Sonic", "Shadow", "Knuckles"],
        correcta: 0
    }
];

//  CONTROL
let indice = 0;
let puntaje = 0;

//  TEMPORIZADOR
let tiempo = 15;
let intervalo;

//  MOSTRAR PREGUNTA
function mostrarPregunta() {

    let preguntaEl = document.getElementById("pregunta");

    //  ANIMACIÓN CORRECTA
    preguntaEl.classList.remove("animate__fadeIn");
    void preguntaEl.offsetWidth;
    preguntaEl.classList.add("animate__fadeIn");

    let actual = preguntas[indice];

    preguntaEl.textContent = actual.pregunta;

    // 🔁 OPCIONES
    for (let i = 0; i < actual.opciones.length; i++) {

        let lbl = document.getElementById("lbl" + i);
        let opcion = document.getElementById("opcion" + i);

        lbl.textContent = actual.opciones[i];

        // animación opción
        lbl.classList.remove("animate__fadeInUp");
        void lbl.offsetWidth;
        lbl.classList.add("animate__animated", "animate__fadeInUp");

        opcion.checked = false;
        opcion.disabled = false;
    }

    document.getElementById("mensaje").textContent = "";
    document.getElementById("btnSiguiente").disabled = true;

    clearInterval(intervalo);
    iniciarTemporizador();
}

// ⏱️ INICIAR TEMPORIZADOR
function iniciarTemporizador() {

    tiempo = 15;
    document.getElementById("tiempo").textContent = tiempo;
    document.getElementById("tiempo").style.color = "black";

    intervalo = setInterval(function() {

        tiempo--;
        document.getElementById("tiempo").textContent = tiempo;

        if (tiempo <= 5) {
            document.getElementById("tiempo").style.color = "red";
        }

        if (tiempo <= 0) {
            clearInterval(intervalo);

            //alerta de tiempo agotado
            Swal.fire({
    icon: "error",
    title: "Tiempo agotado",
    text: "Se acabó el tiempo ⏰",
    confirmButtonText: "Continuar"
});

            document.querySelectorAll('input[name="respuesta"]').forEach(op => {
                op.disabled = true;
            });

            document.getElementById("btnSiguiente").disabled = false;
        }

    }, 1000);
}

// RESPONDER
document.getElementById("btnResponder").addEventListener("click", function() {

    clearInterval(intervalo);

    let seleccion = document.querySelector('input[name="respuesta"]:checked');

    // Alerta si no se seleccionó ninguna opción
    if (!seleccion) {
    Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Debes seleccionar una opción"
    });
    return;
}

    let valor = seleccion.value;
    let correcta = preguntas[indice].correcta;

   if (valor == correcta) {
    let msg = document.getElementById("mensaje");
    msg.textContent = "✅ Correcto";
    msg.className = " text-center fw-bold ";
    puntaje++;
} else {
    let msg = document.getElementById("mensaje");
    msg.textContent = "❌ Incorrecto";
    msg.className = "text-danger text-center fw-bold";

    Swal.fire({
        icon: "error",
        title: "Incorrecto 😢",
        text: "Sigue intentando"
    });
}

    document.getElementById("btnSiguiente").disabled = false;
});

// boton SIGUIENTE, carga nueva pregunta o muestra resultado final
document.getElementById("btnSiguiente").addEventListener("click", function() {

    indice++;

    if (indice < preguntas.length) {
        mostrarPregunta();
    } else {
        document.getElementById("pregunta").textContent = " ¡Fin del cuestionario!";

        document.getElementById("formOpciones").style.display = "none";
        document.getElementById("btnResponder").style.display = "none";
        document.getElementById("btnSiguiente").style.display = "none";

        document.getElementById("resultado").textContent =
            "Tu puntaje es: " + puntaje + " de " + preguntas.length;

        document.getElementById("btnReiniciar").style.display = "inline";

        clearInterval(intervalo);
    }
});

// 🔄 REINICIAR
document.getElementById("btnReiniciar").addEventListener("click", function() {

    indice = 0;
    puntaje = 0;

    document.getElementById("formOpciones").style.display = "block";
    document.getElementById("btnResponder").style.display = "inline";
    document.getElementById("btnSiguiente").style.display = "inline";
    document.getElementById("btnReiniciar").style.display = "none";

    document.getElementById("resultado").textContent = "";

    mostrarPregunta();
});

// 🚀 INICIAR
mostrarPregunta();