import Cl_mVendedores from "../models/Cl_mVendedores";
import Cl_mVentas from "../models/Cl_mVentas";

export default class Cl_vVentas{
    lblmenos100: HTMLLabelElement;
    lblmas100: HTMLLabelElement;
    lbltotVentas: HTMLLabelElement;
    lblMejVen: HTMLLabelElement;
    btProcesarVendedor: HTMLButtonElement;
      tblListado: HTMLTableElement; // Nueva tabla para el listado
    tbodyListado: HTMLTableSectionElement; // Cuerpo de la tabla


    constructor(){
        this.lblmenos100 = document.getElementById(
            "body_lblmenos100",
        ) as HTMLLabelElement;
        this.lblmas100 = document.getElementById(
            "body_lblmas100",
        ) as HTMLLabelElement;
        this.lbltotVentas = document.getElementById(
            "body_lbltotVentas",
        ) as HTMLLabelElement;
        this.lblMejVen = document.getElementById(
            "body_lblMejVen",
        ) as HTMLLabelElement
        this.btProcesarVendedor = document.getElementById(
            "body_btProcesarVendedor",
        ) as HTMLButtonElement;
         this.tblListado = document.getElementById("tblListado") as HTMLTableElement;
        this.tbodyListado = document.getElementById("tbodyListado") as HTMLTableSectionElement;
    }

    reportar({ventas}: {ventas: Cl_mVentas}):void {
        this.lblmenos100!.innerHTML = `${ventas.menos100}`;
        this.lblmas100!.innerHTML = `${ventas.mas100}`;
        this.lbltotVentas!.innerHTML = `${ventas.totVentas}`;
        this.lblMejVen!.innerHTML = `${ventas.MejorVendedor}`;
         this.actualizarListado(ventas.listadoVendedores);
    }
     actualizarListado(listado: {nombre: string, ventas: number}[]): void {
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