export class Elem {
  constructor(adat, index, szuloElem) {
    this.adat = adat;
    this.index = index;
    this.szuloElem = szuloElem;

    this.megjelenit();       
    this.kattintasEsemeny(); 
  }

  megjelenit() {

    const kod = `<div class="elem">${this.adat}</div>`;

    this.szuloElem.insertAdjacentHTML("beforeend", kod);

    this.elem = this.szuloElem.lastElementChild;
  }

  kattintasEsemeny() {
    this.elem.addEventListener("click", () => {
      this.sajatEsemeny();
    });
  }

  sajatEsemeny() {
    console.log("sajátesemény");
    const e = new CustomEvent("katt", { detail: this.index });
    window.dispatchEvent(e);
  }
}