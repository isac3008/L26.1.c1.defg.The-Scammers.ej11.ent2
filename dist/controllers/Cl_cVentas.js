import Cl_mVentas from "../models/Cl_mVentas.js";
import Cl_vVentas from "../views/Cl_vVentas.js";
import Cl_cVendedores from "./Cl_cVendedores.js";
export default class Cl_cVentas {
    mVentas = new Cl_mVentas();
    vVentas = new Cl_vVentas();
    constructor() {
        this.vVentas.btProcesarVendedor.onclick = () => this.procesarVendedor();
    }
    procesarVendedor() {
        new Cl_cVendedores({
            callback: (vendedores) => {
                if (vendedores) {
                    this.mVentas.procesarVendendor(vendedores);
                    this.vVentas.reportar({ ventas: this.mVentas });
                }
            },
        });
    }
}
//# sourceMappingURL=Cl_cVentas.js.map