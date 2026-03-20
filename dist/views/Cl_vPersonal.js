export default class Cl_vPersonal {
    inNombre;
    inTipo;
    inSueldo;
    inSexo;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("personal");
        this.inNombre = document.getElementById("personal_inNombre");
        this.inTipo = document.getElementById("personal_inTipo");
        this.inSueldo = document.getElementById("personal_inSueldo");
        this.inSexo = document.getElementById("personal_inSexo");
        this.btCancelar = document.getElementById("personal_btCancelar");
        this.btAceptar = document.getElementById("personal_btAceptar");
    }
    get nombre() { return this.inNombre.value; }
    get tipo() { return this.inTipo.value; }
    get sueldo() { return +this.inSueldo.value; }
    get sexo() { return this.inSexo.value; }
    mostrar() { this.vista.hidden = false; }
    ocultar() {
        this.vista.hidden = true;
        this.inNombre.value = "";
        this.inSueldo.value = "";
    }
}
//# sourceMappingURL=Cl_vPersonal.js.map