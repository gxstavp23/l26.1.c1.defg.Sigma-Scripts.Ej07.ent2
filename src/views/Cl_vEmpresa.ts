import Cl_mEmpresa from "../models/Cl_mEmpresa.js";

export default class Cl_vEmpresa {
  lblMontoTotal: HTMLElement;
  lblDetalle: HTMLElement;
  lblCantidadPersonal: HTMLElement;
  lblAnalisis: HTMLElement;
  btNuevoPersonal: HTMLButtonElement;

  constructor() {
    this.btNuevoPersonal = document.getElementById("main_btNuevoPersonal") as HTMLButtonElement;
    this.lblMontoTotal = document.getElementById("main_lblMontoTotal") as HTMLElement;
    this.lblDetalle = document.getElementById("main_lblDetalle") as HTMLElement;
    this.lblCantidadPersonal = document.getElementById("main_lblCantidadPersonal") as HTMLElement;
    this.lblAnalisis = document.getElementById("main_lblAnalisis") as HTMLElement;
  }

  reportar(pNombre: string, pAumento: number, m: Cl_mEmpresa): void {
    this.lblDetalle.innerHTML += `${pNombre} tiene un aumento de $${pAumento}<br>`;
    this.lblCantidadPersonal.innerHTML = `${m.cantidadPersonal()}`;
    this.lblMontoTotal.innerHTML = `${m.totalMontoAdicional().toFixed(2)}`;

    this.lblAnalisis.innerHTML = `
      <strong>Análisis adicionales:</strong><br>
      - Mayor aumento: ${m.mayorAumentoStr()}<br>
      - Menor aumento: ${m.menorAumentoStr()}<br>
      - Porcentajes por tipo: Obreros ${m.porcAumentoObreros().toFixed(2)}%, Administrativos ${m.porcAumentoAdmin().toFixed(2)}%<br>
      - Comparativa de sexos: Mujeres (${m.cantidadMujeres()}), Hombres (${m.cantidadHombres()}), 
        Más común: ${m.sexoMasComun()}, 
        Porcentaje Mujeres: ${m.porcMujeres().toFixed(0)}%, 
        Porcentaje Hombres: ${m.porcHombres().toFixed(0)}%
    `;
  }
}