var claseCabecera = /** @class */ (function () {
    function claseCabecera(tituloParam, colorParam, fuenteParam) {
        this.alineado = 'centrado';
        this.titulo = tituloParam;
        this.color = colorParam;
        this.fuente = fuenteParam;
    }
    claseCabecera.prototype.setAlineacion = function (alineadoParam) {
        this.alineado = alineadoParam;
    };
    claseCabecera.prototype.mostrarPropiedades = function () {
        console.log("Titulo: ".concat(this.titulo));
        console.log("Color: ".concat(this.color));
        console.log("Fuente: ".concat(this.fuente));
        console.log("Alineaci\u00F3n: ".concat(this.alineado));
    };
    return claseCabecera;
}());
var pruebaClase = new claseCabecera('prueba', 'morado', 'arial');
pruebaClase.setAlineacion("centrado");
console.log(pruebaClase);
