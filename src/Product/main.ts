import { addProduct, calcStock } from "./product.service";

addProduct({
  id: "1",
  name: "Pro1",
  title: "hola",
  createdAt: new Date(),
  updateAt: new Date(),
  stock: 5,
  category: {
    id: "1",
    name: "Pro1",
    createdAt: new Date(),
    updateAt: new Date(),
  },
  email: "mkdkd@gmail.com",
  password: "1131231",
});
