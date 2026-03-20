export default class Cl_vVendedores {
    inNombre;
    inMontVentas;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("ventas");
        this.inNombre = document.getElementById("vendedores_inNombre");
        this.inMontVentas = document.getElementById("vendedores_inMontVentas");
        this.btCancelar = document.getElementById("vendedores_btCancelar");
        this.btAceptar = document.getElementById("vendedores_btAceptar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get montVentas() {
        return +this.inMontVentas.value;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vVendedores.js.map