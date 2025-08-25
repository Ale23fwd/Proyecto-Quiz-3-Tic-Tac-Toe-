
// Seleccion de elementos HTML
// Trago los elementos que voy a usar en el juego 

const casillas = document.querySelectorAll(".casilla");
const estado = document.getElementById("estado");
const puntosX = document.getElementById("puntosX");
const puntosO = document.getElementById("puntosO");
const empates = document.getElementById("empates");
const btnReiniciar = document.getElementById("reiniciar");
const btnMarcador = document.getElementById("reiniciarMarcador");
const selectorModo = document.getElementById("modo");
const popup = document.getElementById("popup");
const cerrarPopup = document.getElementById("cerrarPopup");

// Variables del juego // Representan el estado actual del juego


let tablero = ["", "", "", "", "", "", "", "", ""];
let jugadorActual = "X"; // empieza siempre  x
let puntos = { X: 0, O: 0, E: 0 };  // marcador de X,O y empates 
let modoJuego = "pvp";  //  aca seria  uno vs uno 

// Condicionales para ganar // Guardan las formas posibles para formar 3 en linea

const lineasGanadoras = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // Filas 
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // Columnas 
  [0, 4, 8], [2, 4, 6]                // Diagonales
];

// Guarda los Datos  dentro de la consola 
// Para que el juego  recuerde marcador y tablero aunque actualice  

function guardarDatos() {
  localStorage.setItem("gatoestado", JSON.stringify({
    tablero, jugadorActual, puntos, modoJuego
  }));
}

// Muestra el tablero y el Marcador 
// Actualiza la pantalla con los datos que tengo guardados 


function renderizar() {
  tablero.forEach((valor, index) => {
    casillas[index].textContent = valor;
  });
  estado.textContent = `Turno del Jugador ${jugadorActual}`;
  puntosX.textContent = puntos.X;
  puntosO.textContent = puntos.O;
  empates.textContent = puntos.E;
  selectorModo.value = modoJuego;
}

// Verifica si alguien gano 
// Revisa si  hay 3 en linea o empate 

function verificarGanador() {
  for (let linea of lineasGanadoras) {
    const [a, b, c] = linea;
    if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
      return tablero[a];        // devuelve X o O 
    }
  }
  return tablero.includes("") ? null : "E";
}
// Movimiento de la CPU (IA)
// Elege una  casilla al azar 

function movimientoCPU() {
  const vacias = [];
  tablero.forEach((v, i) => {
    if (v === "") vacias.push(i);
  });
  const aleatorio = vacias[Math.floor(Math.random() * vacias.length)];
  tablero[aleatorio] = "O";
}

// Click en las Casillas  
//  Cuando el jugador hace  clik en las casillas 

casillas.forEach(casilla => {
  casilla.addEventListener("click", () => {
    const index = parseInt(casilla.dataset.index);
    if (tablero[index] || verificarGanador()) return;    // si la casilla esta terminada el juego termino 

    tablero[index] = jugadorActual;   // Pongo el simbolo del jugador en la casilla 

    // Verifico si alguien gano 
    let ganador = verificarGanador(); 
    if (ganador) {
      if (ganador === "E") {
        estado.textContent = "¡Empate!";
        puntos.E++;
      } else {
        estado.textContent = `¡Ganó ${ganador}!`;
        puntos[ganador]++;
      }
      guardarDatos();
      renderizar();
      return;
    }

    // Cambio de jugador 

    jugadorActual = jugadorActual === "X" ? "O" : "X";

// Si es contra la maquina y le toca a O

    if (modoJuego === "ai" && jugadorActual === "O") {

      
      setTimeout(() => {  // Retraso de un segundo para que no juegue instantaneo
        movimientoCPU();

        ganador = verificarGanador();
        if (ganador) {
          if (ganador === "E") {
            estado.textContent = "¡Empate!";
            puntos.E++;
          } else {
            estado.textContent = `¡Ganó ${ganador}!`;
            puntos[ganador]++;
          }
        } else {
          jugadorActual = "X"; // vuelve el turno de X 
        }

        guardarDatos();
        renderizar();
      }, 1000); // Espera un segundo 
    }

    guardarDatos();
    renderizar();
  });
});

 
// Botones 

// Reinicia la partida (solo tablero)

btnReiniciar.addEventListener("click", () => {
  tablero = ["", "", "", "", "", "", "", "", ""];
  jugadorActual = "X";
  guardarDatos();
  renderizar();
});

// Reinicia el marcador completo 

btnMarcador.addEventListener("click", () => {
  puntos = { X: 0, O: 0, E: 0 };
  guardarDatos();
  renderizar();
});

// Cambia el modo de juego 

selectorModo.addEventListener("change", () => {
  modoJuego = selectorModo.value;
  btnReiniciar.click();
  guardarDatos();
});

// Popup de Bienvenida 
// Muestra el mensaje inicial hasta que el usuario lo cierre

cerrarPopup.addEventListener("click", () => {
  popup.style.display = "none";
});

// Arranque Inicial 
// al abrir la pagina muestra tablero y datos 

renderizar();
