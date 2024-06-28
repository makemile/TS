//loa parametros opcionales siempre van al final
export const createProduct = (
  id: string | number,
  isNew?: boolean,
  stock?: number
) => {
  return {
    id,
    isNew: isNew || true,
    stock: stock || 10
  };
};
//cuando no nos trae algun valor nos arrojara null pero podemos colocarle una condicion
let p1 = createProduct(1,true,12);
let p2 = createProduct(1,true);