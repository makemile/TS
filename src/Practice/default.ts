export function createProduct(
    id: string | number,
    isNew: boolean = true,
    stock: number = 10,
  ) {
    return {
      id,
      stock,
      isNew,
    };
  }

  export function presentar(nombre: string, edad: number = 25): string {
    return `${nombre} tiene ${edad} años.`;
}

export function sumarConBase(base: number = 10, ...numeros: number[]): number {
  return base + numeros.reduce((total, num) => total + num, 0);
}

export function ejemplo(valor: string = "Por defecto"): string {
  return valor;
}
  
  const p1 = createProduct(1, true, 12);
  console.log(p1)
  const p3 = createProduct(1, false, 0);
  console.log(p3)