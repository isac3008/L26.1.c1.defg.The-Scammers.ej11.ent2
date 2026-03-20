import Cl_mVendedores from "./Cl_mVendedores.js";

export default class Cl_mVentas{
    private _men100: number = 0;
    private _may100: number = 0;
    private _acmVentas: number = 0;
    private _mayMontoVenta: number=0;
    private _mejorVendedor: string="";
private _listadoVendedores: {nombre: string, ventas: number}[] = [];
    procesarVendendor(vendedores: Cl_mVendedores):void {
        if(vendedores.montVentas <= 100)
            this._men100++;
        
        if(vendedores.montVentas > 100)
            this._may100++;

        this._acmVentas += vendedores.montVentas;
        
        if(vendedores.montVentas>this._mayMontoVenta){
            this._mayMontoVenta=vendedores.montVentas
            this._mejorVendedor=vendedores.nombre
        }
        this._listadoVendedores.push({
            nombre: vendedores.nombre,
            ventas: vendedores.montVentas
        });

    }
    get  menos100():number {
        return this._men100;
    }
    get mas100(): number {
        return this._may100;
    }
    get totVentas(): number {
        return this._acmVentas;
    }
    get MejorVendedor(): string{
        return this._mejorVendedor;
    }
     get listadoVendedores(): {nombre: string, ventas: number}[] {
        return this._listadoVendedores;
    }
}