export default class Cl_vEmpresa {
    lblMontoTotal;
    lblDetalle;
    lblCantidadPersonal;
    lblAnalisis;
    btNuevoPersonal;
    constructor() {
        this.btNuevoPersonal = document.getElementById("main_btNuevoPersonal");
        this.lblMontoTotal = document.getElementById("main_lblMontoTotal");
        this.lblDetalle = document.getElementById("main_lblDetalle");
        this.lblCantidadPersonal = document.getElementById("main_lblCantidadPersonal");
        this.lblAnalisis = document.getElementById("main_lblAnalisis");
    }
    reportar(pNombre, pAumento, m) {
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
//# sourceMappingURL=Cl_vEmpresa.js.map