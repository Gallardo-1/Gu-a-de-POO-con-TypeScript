

class claseCabecera {
    private titulo: string;
    private color: string;
    private fuente: string;
    private alineado= 'centrado';

        constructor(tituloParam:string,colorParam:string,fuenteParam:string){
            this.titulo = tituloParam;
            this.color = colorParam;
            this.fuente = fuenteParam;
        }

        setAlineacion(alineadoParam: 'izquieda' | 'centrado' | 'derecha'){
            this.alineado = alineadoParam;
        }

        mostrarPropiedades(){
            console.log(`Titulo: ${this.titulo}`);
            console.log(`Color: ${this.color}`);
            console.log(`Fuente: ${this.fuente}`);
            console.log(`Alineación: ${this.alineado}`);
        }
}

const pruebaClase = new claseCabecera('prueba','morado','arial');
pruebaClase.setAlineacion("centrado");
console.log(pruebaClase);