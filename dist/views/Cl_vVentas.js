export default class Cl_vVentas {
    lblmenos100;
    lblmas100;
    lbltotVentas;
    lblMejVen;
    btProcesarVendedor;
    tblListado; // Nueva tabla para el listado
    tbodyListado; // Cuerpo de la tabla
    constructor() {
        this.lblmenos100 = document.getElementById("body_lblmenos100");
        this.lblmas100 = document.getElementById("body_lblmas100");
        this.lbltotVentas = document.getElementById("body_lbltotVentas");
        this.lblMejVen = document.getElementById("body_lblMejVen");
        this.btProcesarVendedor = document.getElementById("body_btProcesarVendedor");
        this.tblListado = document.getElementById("tblListado");
        this.tbodyListado = document.getElementById("tbodyListado");
    }
    reportar({ ventas }) {
        this.lblmenos100.innerHTML = `${ventas.menos100}`;
        this.lblmas100.innerHTML = `${ventas.mas100}`;
        this.lbltotVentas.innerHTML = `${ventas.totVentas}`;
        this.lblMejVen.innerHTML = `${ventas.MejorVendedor}`;
        this.actualizarListado(ventas.listadoVendedores);
    }
    actualizarListado(listado) {
        // Limpiar la tabla
        this.tbodyListado.innerHTML = "";
        // Agregar cada vendedor a la tabla
        listado.forEach((vendedor, index) => {
            const fila = this.tbodyListado.insertRow();
            const celdaNumero = fila.insertCell(0);
            const celdaNombre = fila.insertCell(1);
            const celdaVentas = fila.insertCell(2);
            celdaNumero.innerHTML = `${index + 1}`;
            celdaNombre.innerHTML = vendedor.nombre;
            celdaVentas.innerHTML = `$${vendedor.ventas}`;
        });
        // Mostrar la tabla si hay elementos
        this.tblListado.hidden = listado.length === 0;
    }
}
//# sourceMappingURL=Cl_vVentas.js.map