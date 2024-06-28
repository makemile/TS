import { Product, Sizes } from "./product.model";

export const product: Product[] = [];

export const addProduct = (data: {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  title: string;
  stock: number;
  size?: Sizes 
}) => {
  product.push(data);
};

export const calcStock = (): number => {
  let total = 0;
  product.forEach((element) => {
    total += element.stock;
  });
  return total;
};
