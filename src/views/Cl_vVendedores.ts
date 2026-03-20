export default class Cl_vVendedores{
    inNombre: HTMLInputElement;
    inMontVentas: HTMLInputElement;
    btCancelar: any;
    btAceptar: any;
    vista: HTMLElement;

    constructor(){
        this.vista = document.getElementById("ventas") as HTMLElement;
        this.inNombre = document.getElementById("vendedores_inNombre") as HTMLInputElement;
        this.inMontVentas = document.getElementById("vendedores_inMontVentas") as HTMLInputElement;
        this.btCancelar = document.getElementById("vendedores_btCancelar");
        this.btAceptar = document.getElementById("vendedores_btAceptar");
        this.mostrar();
    }
    get nombre(): string {
        return this.inNombre.value
    }
    get montVentas(): number {
        return +this.inMontVentas.value
    }

    mostrar(): void {
        if (this.vista === null) return;
        this.vista.hidden = false;
    }
    
    ocultar(): void {
        if (this.vista === null) return;
        this.vista.hidden = true;
    }
    
}