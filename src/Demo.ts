import { product } from "./Product/product.service";

async () => {
  const myCart = [];
  const limit = 2;
  async function getProducts() {
    const rta = await fetch("http://api.escuelajs.co/api/v1/products", {
      method: "GET",
    });
    const data = await rta.json();
    product.concat(data);
  }
  function getTotal() {
    let total = 0;
    for (let i = 0; i < product.length; i++) {
      total += product[i].stock;
    }
    return total;
  }
  function addProduct(index: number) {
    if (getTotal() <= limit) {
      myCart.push(product[index]);
    }
  }
  await getProducts();
  addProduct(1);
  addProduct(2);
  const total = getTotal();
  const person = { name: "Nicolas", lastName: "Molina" };
  const rta = `${person} - ${limit}`
};
