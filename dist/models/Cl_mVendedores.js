export default class Cl_mVendedores {
    _nombre = "";
    _montVentas = 0;
    constructor({ nombre, montVentas } = {
        nombre: "",
        montVentas: 0,
    }) {
        this._nombre = nombre;
        this._montVentas = montVentas;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set montVentas(montVentas) {
        this._montVentas = +montVentas;
    }
    get montVentas() {
        return this._montVentas;
    }
}
//# sourceMappingURL=Cl_mVendedores.js.map