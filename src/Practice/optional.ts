export function createProduct(
  id: string | number,
  isNew: Boolean,
  stock?: number,
) {
  return {
    id,
    stock:stock ?? 10,
    isNew: isNew ?? true
  };
}

const p1 = createProduct(1, true, 12);
console.log(p1)
const p3 = createProduct(1, false, 0);
console.log(p3)
//dejar los parametros opcionales al final
//nullish-coalescing Esto es útil cuando valores como 0, false o una cadena vacía ('') son válidos y no deberían ser reemplazados