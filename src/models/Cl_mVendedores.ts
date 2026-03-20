export default class Cl_mVendedores{
    private _nombre: string= "";
    private _montVentas: number= 0;

    constructor(
        {nombre, montVentas}: {nombre: string; montVentas: number} = {
          nombre:"",
          montVentas:0,
        }
    ){
        this._nombre = nombre;
        this._montVentas = montVentas;
    }
    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get nombre(): string {
        return this._nombre;
    }
    set montVentas(montVentas: number){
        this._montVentas = +montVentas;
    }
    get montVentas(): number {
        return this._montVentas;
    }
}