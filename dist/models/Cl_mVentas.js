export default class Cl_mVentas {
    _men100 = 0;
    _may100 = 0;
    _acmVentas = 0;
    _mayMontoVenta = 0;
    _mejorVendedor = "";
    _listadoVendedores = [];
    procesarVendendor(vendedores) {
        if (vendedores.montVentas <= 100)
            this._men100++;
        if (vendedores.montVentas > 100)
            this._may100++;
        this._acmVentas += vendedores.montVentas;
        if (vendedores.montVentas > this._mayMontoVenta) {
            this._mayMontoVenta = vendedores.montVentas;
            this._mejorVendedor = vendedores.nombre;
        }
        this._listadoVendedores.push({
            nombre: vendedores.nombre,
            ventas: vendedores.montVentas
        });
    }
    get menos100() {
        return this._men100;
    }
    get mas100() {
        return this._may100;
    }
    get totVentas() {
        return this._acmVentas;
    }
    get MejorVendedor() {
        return this._mejorVendedor;
    }
    get listadoVendedores() {
        return this._listadoVendedores;
    }
}
//# sourceMappingURL=Cl_mVentas.js.map