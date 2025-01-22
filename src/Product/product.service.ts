import { Product } from "./product.model";

export const product: Product[] = [];

export const addProduct = (data: Product) => {
  product.push(data);
};

export const calcStock = (): number => {
  let total = 0;
  product.forEach((element) => {
    total += element.stock;
  });
  return total;
};
