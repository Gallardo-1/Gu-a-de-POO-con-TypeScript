

class cuenta{
    private nombre:string;
    private cantidad: number;
    private tipoCuenta: string;
    private numeroCuenta: string;

        constructor(nombreParam:string,cantidadParam:number,tipoCuentaParam:string,numeroCuentaParam:string){
            this.nombre = nombreParam;
            this.cantidad = cantidadParam;
            this.tipoCuenta = tipoCuentaParam;
            this.numeroCuenta = numeroCuentaParam;
        }

        depositar(cantidadParam:number):number|string{
            this.cantidad = cantidadParam; 
            let mensaje = "El valor a depositar debe ser mayor a $5.00";
            let mensaje2 = `Ha depositado correctamente: ${this.cantidad}`;
                if(this.cantidad < 5.00){
                  return mensaje;
                }else{
                   return mensaje2 = `Ha depositado correctamente: ${this.cantidad}`;
                }

        }

        retirar(cantidadParam:number):number | string{
            const mensaje = "El valor a retirar debe ser mayor a $5.00"
            const mensaje2 = `A retirado exitosamente ${cantidadParam}, saldo remanente: ${this.cantidad} `;
            const mensaje3 = "Saldo insuficiente";

            if(cantidadParam < 5 ){
                return mensaje;
            }else if (this.cantidad >= cantidadParam){
                this.cantidad -= cantidadParam;
                return mensaje2;
            }else{
                return mensaje3;
            }

        }

        mostrarDatos():void {
            console.log(`Nombre: ${this.nombre}`);
            console.log(`Tipo de cuenta: ${this.tipoCuenta}`);
            console.log(`Numero de cuenta: ${this.numeroCuenta}`);
            console.log(`Cantidad en la cuenta: ${this.cantidad}`);
  }


}

// Ejemplo
const cuentesita = new cuenta('Henry', 10, 'Ahorro', '12345678');
cuentesita.depositar(100);
cuentesita.retirar(50);
cuentesita.mostrarDatos();