import Cl_mVendedores from "../models/Cl_mVendedores.js";
import vista from "../views/Cl_vVendedores.js";

export default class Cl_cVendedores{
    private vista = new vista();
    callback: (vendedores: Cl_mVendedores | null) => void;

    constructor({
        callback,
    }: {
        callback: (vendedores: Cl_mVendedores | null) => void;
    }) {
        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick(){
        this.callback(
            new Cl_mVendedores({
                nombre: this.vista.nombre,
                montVentas: this.vista.montVentas
            }),
        );
        this.vista.ocultar();
    }
}