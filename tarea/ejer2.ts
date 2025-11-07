

class calculadora{
    private a:number;
    private b:number;

        constructor(aParam:number,bParam:number){
            this.a = aParam;
            this.b = bParam; 
       }

       sumar(a:number,b:number):number{
        return a + b;
       }

       restar(a:number,b:number):number{
        return a - b;
       }

       multiplicar(a:number,b:number):number{
        return a * b;
       }

       dividir(a:number,b:number):number|undefined{
          if(b == 0){
            return   undefined;
            }else{
            return a / b;
            }
       }

       potencia(a:number,b:number):number{
        return a ** b;
       }

       factorial(a:number):number{
        if(a == 0 || a == 1){
            return 1;
        }else{
            return a * this.factorial(a - 1);
        }
    }
}

// Ejemplo
const calculadorita = new calculadora(0,0); 
console.log("Suma: " + calculadorita.sumar(5,3));
console.log("Resta: " + calculadorita.restar(5,3));
console.log("Multiplicación: " + calculadorita.multiplicar(5,3));
console.log("División: " + calculadorita.dividir(5,0));
console.log("Potencia: " + calculadorita.potencia(5,3));
console.log("Factorial: " + calculadorita.factorial(5));