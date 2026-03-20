import Cl_mPersonal from "../models/Cl_mPersonal.js";
import Cl_vPersonal from "../views/Cl_vPersonal.js";
export default class Cl_cPersonal {
    vista = new Cl_vPersonal();
    callback;
    constructor({ callback }) {
        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        if (this.vista.nombre && this.vista.sueldo > 0) {
            this.callback(new Cl_mPersonal({
                nombre: this.vista.nombre,
                tipo: this.vista.tipo,
                sueldo: this.vista.sueldo,
                sexo: this.vista.sexo
            }));
            this.vista.ocultar();
        }
        else {
            alert("Por favor rellene los datos correctamente");
        }
    }
}
//# sourceMappingURL=Cl_cPersonal.js.map