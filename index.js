import Tabla from "./Tabla.js";

const szuloElem = document.querySelector(".tarolo");

const TABLA = ["", "O", "", "", "X", "", "", "", ""];
let lepes = 0;

new Tabla(TABLA, szuloElem);

window.addEventListener("katt", (event) => {
  const index = event.detail;

  if (TABLA[index] === "") {
    TABLA[index] = lepes % 2 === 0 ? "X" : "O";
    lepes++;

    new Tabla(TABLA, szuloElem); 
  }
});