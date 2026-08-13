class Persona {
  private readonly dni: string;
  nombre: string;
  private _edad!: number;
  private _email!: string;

  constructor(dni: string, nombre: string, edad: number, email: string) {
    this.dni = dni;
    this.nombre = nombre;
    this.edad = edad; 
    this.email = email;
  }

  get edad(): number {
    return this._edad;
  }
  set edad(valor: number) {
    if (valor < 0 || valor > 120) {
      throw new Error("Edad inválida: debe estar entre 0 y 120");
    }
    this._edad = valor;
  }

  get email(): string {
    return this._email;
  }
  set email(valor: string) {
    if (!valor.includes("@")) {
      throw new Error("Email inválido: falta el @");
    }
    this._email = valor;
  }

  get esMayorDeEdad(): boolean {
    return this._edad >= 18;
  }

  get datosPublicos(): string {
    return `${this.nombre} — ${this.esMayorDeEdad ? "mayor de edad" : "menor de edad"}`;
  }
}

const p = new Persona("12345678", "Nata", 22, "nata@mail.com");
console.log(p.datosPublicos);
console.log("¿Mayor de edad?", p.esMayorDeEdad);
p.edad = 30;
console.log("Nueva edad:", p.edad);

try {
  p.edad = -5;
} catch (e) {
  console.log("Error capturado:", (e as Error).message);
}