var calculadora = /** @class */ (function () {
    function calculadora(aParam, bParam) {
        this.a = aParam;
        this.b = bParam;
    }
    calculadora.prototype.sumar = function (a, b) {
        return a + b;
    };
    calculadora.prototype.restar = function (a, b) {
        return a - b;
    };
    calculadora.prototype.multiplicar = function (a, b) {
        return a * b;
    };
    calculadora.prototype.dividir = function (a, b) {
        if (b == 0) {
            return undefined;
        }
        else {
            return a / b;
        }
    };
    calculadora.prototype.potencia = function (a, b) {
        return Math.pow(a, b);
    };
    calculadora.prototype.factorial = function (a) {
        if (a == 0 || a == 1) {
            return 1;
        }
        else {
            return a * this.factorial(a - 1);
        }
    };
    return calculadora;
}());
// Ejemplo
var calculadorita = new calculadora(0, 0);
console.log("Suma: " + calculadorita.sumar(5, 3));
console.log("Resta: " + calculadorita.restar(5, 3));
console.log("Multiplicación: " + calculadorita.multiplicar(5, 3));
console.log("División: " + calculadorita.dividir(5, 0));
console.log("Potencia: " + calculadorita.potencia(5, 3));
console.log("Factorial: " + calculadorita.factorial(5));
