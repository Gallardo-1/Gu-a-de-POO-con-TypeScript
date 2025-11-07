

class Cancion{
    titulo:string;
    genero:string;
    private autor:string;

        constructor(tituloParam:string,generoParam:string){
            this.titulo = tituloParam;
            this.genero = generoParam;
            this.autor = '';
        }

        getAutor():string{
            return this.autor;
        }

        setAutor(autorParam:string):string{
            return this.autor = autorParam;
        }

        mostrarDatos(){
            console.log(`Titulo: ${this.titulo}`);
            console.log(`Genero: ${this.genero}`);
            console.log(`Autor: ${this.autor}`);
        }
}
// Ejemplo
const cancioncita = new Cancion("prueba","normal");
cancioncita.setAutor("Henry");

cancioncita.mostrarDatos();