// --- VARIABLES GLOBALES ---
let triunfosJugador = 0;
let triunfosPC = 0;
let empates = 0; // Contador de empates

// Referencias al HTML (DOM)
const spanJugador = document.getElementById("puntos-jugador");
const spanEmpate = document.getElementById("puntos-empate");
const spanPC = document.getElementById("puntos-pc");
const visualJugador = document.getElementById("visual-jugador");
const visualPC = document.getElementById("visual-pc");
const textoResultado = document.getElementById("mensaje-resultado");

// Objeto para traducir los números a texto y emojis de forma fácil
const opciones = {
    1: { nombre: "Piedra", emoji: "🗻" },
    2: { nombre: "Papel", emoji: "🧻" },
    3: { nombre: "Tijera", emoji: "✂️" }
};


// --- FUNCIONES ---

// Función para que la PC elija un número aleatorio entre 1 y 3
function eleccionAleatoria() {
    return Math.floor(Math.random() * 3) + 1;
}

// Función principal que se activa con los botones
function jugar(eleccionJugador) {
    let eleccionPC = eleccionAleatoria();

    // Se muestra en pantalla qué eligió cada parte
    visualJugador.innerText = opciones[eleccionJugador].emoji;
    visualPC.innerText = opciones[eleccionPC].emoji;


    // --- LÓGICA DE COMPARACIÓN ---
    
    // 1. Se valida primero si es EMPATE
    if (eleccionJugador == eleccionPC) {
        empates++;
        textoResultado.innerText = "¡ES UN EMPATE!";
        textoResultado.style.color = "var(--amarillo-empate)";
    } 
    // 2. Se valida si el JUGADOR GANA
    else if (
        (eleccionJugador == 1 && eleccionPC == 3) || // Piedra vence Tijera
        (eleccionJugador == 2 && eleccionPC == 1) || // Papel vence Piedra
        (eleccionJugador == 3 && eleccionPC == 2)    // Tijera vence Papel
    ) {
        triunfosJugador++;
        textoResultado.innerText = "¡GANASTE ESTA RONDA!";
        textoResultado.style.color = "var(--azul-jugador)";
    } 
    // 3. Si no fue empate ni se ganó, entonces la COMPUTADORA gana
    else {
        triunfosPC++;
        textoResultado.innerText = "LA PC GANA ESTA RONDA...";
        textoResultado.style.color = "var(--rojo-pc)";
    }

    // Se actualiza el marcador en la pantalla
    actualizarMarcador();
}

// Función para actualizar los números en el HTML
function actualizarMarcador() {
    spanJugador.innerText = triunfosJugador;
    spanEmpate.innerText = empates;
    spanPC.innerText = triunfosPC;
}

// Función para limpiar todo y volver a empezar
function reiniciar() {
    triunfosJugador = 0;
    triunfosPC = 0;
    empates = 0;
    actualizarMarcador();
    
    visualJugador.innerText = "❔";
    visualPC.innerText = "❔";
    textoResultado.innerText = "¡ELIGE TU ARMA!";
    textoResultado.style.color = "#000";
}