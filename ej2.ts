class CuentaBancaria {
  readonly titular: string;
  private saldo: number;
  private historial: string[] = [];

  constructor(titular: string, saldoInicial: number) {
    this.titular = titular;
    this.saldo = saldoInicial;
    this.historial.push(`saldo inicial: ${saldoInicial}`);
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      throw new Error("El monto a depositar debe ser mayor a 0");
    }
    this.saldo += monto;
    this.historial.push(`depósito: +${monto}`);
  }

  retirar(monto: number): void {
    if (monto <= 0) {
      throw new Error("El monto a retirar debe ser mayor a 0");
    }
    if (monto > this.saldo) {
      throw new Error("Saldo insuficiente");
    }
    this.saldo -= monto;
    this.historial.push(`retiro: -${monto}`);
  }

  consultarSaldo(): number {
    return this.saldo;
  }

  obtenerHistorial(): string[] {
    return [...this.historial]; 
  }
}

const cuenta = new CuentaBancaria("Nata", 1000);
cuenta.depositar(2000);
cuenta.retirar(500);
console.log("Saldo:", cuenta.consultarSaldo());
console.log("Historial:", cuenta.obtenerHistorial());

const copia = cuenta.obtenerHistorial();
copia.push("movimiento falso");
console.log("El historial real sigue intacto:", cuenta.obtenerHistorial());