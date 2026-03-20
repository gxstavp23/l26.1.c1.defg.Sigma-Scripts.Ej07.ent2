import Cl_mPersonal from "./Cl_mPersonal.js";

export default class Cl_mEmpresa {
  private acMontoAdicional: number;
  private acAumentoObreros: number;
  private acAumentoAdmin: number;
  private cnPersonal: number;
  private cnHombres: number;
  private cnMujeres: number;
  private nombreMayorAumento: string;
  private montoMayorAumento: number;
  private nombreMenorAumento: string;
  private montoMenorAumento: number;

  constructor() {
    this.acMontoAdicional = 0;
    this.acAumentoObreros = 0;
    this.acAumentoAdmin = 0;
    this.cnPersonal = 0;
    this.cnHombres = 0;
    this.cnMujeres = 0;
    this.nombreMayorAumento = "";
    this.montoMayorAumento = 0;
    this.nombreMenorAumento = "";
    this.montoMenorAumento = Infinity;
  }

  procesarPersonal(p: Cl_mPersonal): void {
    const aumentoActual = p.aumento();
    this.cnPersonal++;
    this.acMontoAdicional += aumentoActual;

    // acumular por tipo
    if (p.tipo === "O") this.acAumentoObreros += aumentoActual;
    else if (p.tipo === "A") this.acAumentoAdmin += aumentoActual;

    // contar por sexo
    if (p.sexo === "V") this.cnHombres++;
    else if (p.sexo === "H") this.cnMujeres++;

    // mayor aumento
    if (aumentoActual > this.montoMayorAumento) {
      this.montoMayorAumento = aumentoActual;
      this.nombreMayorAumento = p.nombre;
    }

    // menor aumento
    if (aumentoActual < this.montoMenorAumento) {
      this.montoMenorAumento = aumentoActual;
      this.nombreMenorAumento = p.nombre;
    }
  }

  totalMontoAdicional() { return this.acMontoAdicional; }
  cantidadPersonal() { return this.cnPersonal; }

  porcAumentoObreros() { return (this.acAumentoObreros / this.acMontoAdicional) * 100 || 0; }
  porcAumentoAdmin() { return (this.acAumentoAdmin / this.acMontoAdicional) * 100 || 0; }

  mayorAumentoStr() { return `${this.nombreMayorAumento} con $${this.montoMayorAumento}`; }
  menorAumentoStr() { return `${this.nombreMenorAumento} con $${this.montoMenorAumento}`; }

  sexoMasComun() {
    if (this.cnMujeres > this.cnHombres) return "Mujeres";
    if (this.cnHombres > this.cnMujeres) return "Hombres";
    return "Empate";
  }

  cantidadMujeres() { return this.cnMujeres; }
  cantidadHombres() { return this.cnHombres; }
  porcMujeres() { return (this.cnMujeres / this.cnPersonal) * 100 || 0; }
  porcHombres() { return (this.cnHombres / this.cnPersonal) * 100 || 0; }
}