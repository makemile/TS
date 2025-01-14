import { addProduct, calcStock, product } from "./product.service";

addProduct({
  name: "Pro1",
  createdAt: new Date(1993, 1, 1),
  stock: 5,
  email: "",
  password: "",
  title: ""
});

  
  addProduct({
    name: "Pro2",
    createdAt: new Date(1993, 1, 1),
    stock: 6,
    size: "XL",
    email: "",
    password: "",
    title: ""
  });

  const total = calcStock();