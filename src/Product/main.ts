import { addProduct, calcStock, product } from "./product.service";

addProduct({
    name:"Pro1",
    createdAt:new Date(1993,1,1),
    stock:5
  });

  
  addProduct({
    name:"Pro2",
    createdAt:new Date(1993,1,1),
    stock:6,
    size:"XL"
  });

  const total = calcStock();