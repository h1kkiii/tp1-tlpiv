class Empleado {
  protected nombre: string;
  protected antiguedad: number;

  constructor(nombre: string, antiguedad: number) {
    this.nombre = nombre;
    this.antiguedad = antiguedad;
  }

  calcularSueldo(): number {
    return 0;
  }

  describir(): string {
    return `${this.nombre} (${this.antiguedad} años) — sueldo: $${this.calcularSueldo()}`;
  }
}

class EmpleadoFijo extends Empleado {
  protected sueldoBase: number;
  constructor(nombre: string, antiguedad: number, sueldoBase: number) {
    super(nombre, antiguedad);
    this.sueldoBase = sueldoBase;
  }
  calcularSueldo(): number {
    return this.sueldoBase + this.sueldoBase * 0.02 * this.antiguedad;
  }
}

class EmpleadoPorHoras extends Empleado {
  protected horasTrabajadas: number;
  protected valorHora: number;
  constructor(nombre: string, antiguedad: number, horasTrabajadas: number, valorHora: number) {
    super(nombre, antiguedad);
    this.horasTrabajadas = horasTrabajadas;
    this.valorHora = valorHora;
  }
  calcularSueldo(): number {
    return this.horasTrabajadas * this.valorHora; 
  }
}

class EmpleadoPorComision extends Empleado {
  protected ventasDelMes: number;
  protected porcentajeComision: number;
  constructor(nombre: string, antiguedad: number, ventasDelMes: number, porcentajeComision: number) {
    super(nombre, antiguedad);
    this.ventasDelMes = ventasDelMes;
    this.porcentajeComision = porcentajeComision;
  }
  calcularSueldo(): number {
    return this.ventasDelMes * this.porcentajeComision / 100;
  }
}

function calcularNomina(empleados: Empleado[]): number {
  let total = 0;
  for (const emp of empleados) {
    total += emp.calcularSueldo();
  }
  return total;
}

const empleados: Empleado[] = [
  new EmpleadoFijo("Juan", 3, 100000),
  new EmpleadoPorHoras("Ana", 1, 80, 1500),
  new EmpleadoPorComision("Leo", 5, 500000, 10),
];

for (const emp of empleados) {
  console.log(emp.describir());
}

console.log("Nómina total: $" + calcularNomina(empleados));