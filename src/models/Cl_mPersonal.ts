export default class Cl_mPersonal {
  private _nombre: string;
  private _tipo: string; 
  private _sueldo: number;
  private _sexo: string; 

  constructor({ nombre, tipo, sueldo, sexo }: { nombre: string; tipo: string; sueldo: number; sexo: string }) {
    this._nombre = nombre;
    this._tipo = tipo.toUpperCase();
    this._sueldo = +sueldo;
    this._sexo = sexo.toUpperCase();
  }

  set nombre(n: string) { this._nombre = n; }
  get nombre(): string { return this._nombre; }

  set tipo(t: string) { this._tipo = t.toUpperCase(); }
  get tipo(): string { return this._tipo; }

  set sueldo(s: number) { this._sueldo = +s; }
  get sueldo(): number { return this._sueldo; }

  set sexo(s: string) { this._sexo = s.toUpperCase(); }
  get sexo(): string { return this._sexo; }

  aumento(): number {
    if (this.tipo === "O") return this.sueldo * 0.20;
    if (this.tipo === "A") return this.sueldo * 0.10;
    return 0;
  }
}