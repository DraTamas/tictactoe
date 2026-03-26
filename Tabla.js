import { Elem } from "./Elem.js";

export default class Tabla {
  constructor(lista, szuloElem) {
    this.lista = lista;
    this.szuloElem = szuloElem;
    this.megjelenit();
  }

  megjelenit() {
    
    this.szuloElem.innerHTML = "";

    this.lista.forEach((adat, index) => {
      new Elem(adat, index, this.szuloElem);
    });
  }
}