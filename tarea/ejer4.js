var cuenta = /** @class */ (function () {
    function cuenta(nombreParam, cantidadParam, tipoCuentaParam, numeroCuentaParam) {
        this.nombre = nombreParam;
        this.cantidad = cantidadParam;
        this.tipoCuenta = tipoCuentaParam;
        this.numeroCuenta = numeroCuentaParam;
    }
    cuenta.prototype.depositar = function (cantidadParam) {
        this.cantidad = cantidadParam;
        var mensaje = "El valor a depositar debe ser mayor a $5.00";
        var mensaje2 = "Ha depositado correctamente: ".concat(this.cantidad);
        if (this.cantidad < 5.00) {
            return mensaje;
        }
        else {
            return mensaje2 = "Ha depositado correctamente: ".concat(this.cantidad);
        }
    };
    cuenta.prototype.retirar = function (cantidadParam) {
        var mensaje = "El valor a retirar debe ser mayor a $5.00";
        var mensaje2 = "A retirado exitosamente ".concat(cantidadParam, ", saldo remanente: ").concat(this.cantidad, " ");
        var mensaje3 = "Saldo insuficiente";
        if (cantidadParam < 5) {
            return mensaje;
        }
        else if (this.cantidad >= cantidadParam) {
            this.cantidad -= cantidadParam;
            return mensaje2;
        }
        else {
            return mensaje3;
        }
    };
    cuenta.prototype.mostrarDatos = function () {
        console.log("Nombre: ".concat(this.nombre));
        console.log("Tipo de cuenta: ".concat(this.tipoCuenta));
        console.log("Numero de cuenta: ".concat(this.numeroCuenta));
        console.log("Cantidad en la cuenta: ".concat(this.cantidad));
    };
    return cuenta;
}());
var cuentesita = new cuenta('Henry', 10, 'Ahorro', '12345678');
cuentesita.depositar(100);
cuentesita.retirar(50);
cuentesita.mostrarDatos();
