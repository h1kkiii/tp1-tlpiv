class Producto {
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;

  constructor(nombre: string, precio: number, categoria: string, stock: number) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
    this.stock = stock;
  }

  describir(): string {
    return `${this.nombre} (${this.categoria}): $${this.precio} — ${this.stock} unidades`;
  }

  hayStock(cantidad: number): boolean {
    return this.stock - cantidad >= 0;
  }

  venderUnidades(cantidad: number): void {
    if (this.hayStock(cantidad)) {
      this.stock -= cantidad;
      console.log(`Vendiste ${cantidad} de ${this.nombre}. Stock restante: ${this.stock}`);
    } else {
      console.log(`No hay stock suficiente de ${this.nombre} (disponible: ${this.stock})`);
    }
  }

  aplicarDescuento(porcentaje: number): number {
    return this.precio - (this.precio * porcentaje / 100);
  }
}

const teclado = new Producto("Teclado", 10000, "electrónica", 5);
console.log(teclado.describir());
console.log("¿Hay stock para 3?", teclado.hayStock(3));
teclado.venderUnidades(3);
teclado.venderUnidades(10);
console.log("Precio con 20% off:", teclado.aplicarDescuento(20));
console.log("El precio original sigue igual:", teclado.precio);