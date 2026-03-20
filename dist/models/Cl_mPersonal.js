export default class Cl_mPersonal {
    _nombre;
    _tipo;
    _sueldo;
    _sexo;
    constructor({ nombre, tipo, sueldo, sexo }) {
        this._nombre = nombre;
        this._tipo = tipo.toUpperCase();
        this._sueldo = +sueldo;
        this._sexo = sexo.toUpperCase();
    }
    set nombre(n) { this._nombre = n; }
    get nombre() { return this._nombre; }
    set tipo(t) { this._tipo = t.toUpperCase(); }
    get tipo() { return this._tipo; }
    set sueldo(s) { this._sueldo = +s; }
    get sueldo() { return this._sueldo; }
    set sexo(s) { this._sexo = s.toUpperCase(); }
    get sexo() { return this._sexo; }
    aumento() {
        if (this.tipo === "O")
            return this.sueldo * 0.20;
        if (this.tipo === "A")
            return this.sueldo * 0.10;
        return 0;
    }
}
//# sourceMappingURL=Cl_mPersonal.js.map