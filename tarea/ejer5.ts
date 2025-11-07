


abstract class Persona {
  protected nombre: string;
  protected apellido: string;
  protected direccion: string;
  protected telefono: string;
  protected edad: number;

  constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.direccion = direccion;
    this.telefono = telefono;
    this.edad = edad;
  }

  verificarEdad() {
    console.log(this.edad >= 18 ? 'Es mayor de edad' : 'Es menor de edad');
  }

  abstract mostrarDatos(): void;
}

class Empleado extends Persona {
  private sueldo: number;

  constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number, sueldo: number) {
    super(nombre, apellido, direccion, telefono, edad);
    this.sueldo = sueldo;
  }

  cargarSueldo(sueldo: number) {
    this.sueldo = sueldo;
  }

  imprimirSueldo() {
    console.log(`Sueldo: $${this.sueldo}`);
  }

  mostrarDatos() {
    console.log(`Nombre: ${this.nombre} ${this.apellido}`);
    console.log(`Dirección: ${this.direccion}`);
    console.log(`Teléfono: ${this.telefono}`);
    console.log(`Edad: ${this.edad}`);
  }
}

// Ejemplo
const empleado = new Empleado('Henry', 'Gallardo', 'San Miguel', '7753-1083', 26, 680);
empleado.mostrarDatos();
empleado.verificarEdad();
empleado.imprimirSueldo();