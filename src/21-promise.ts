import axios from "axios";
import { Product } from "./Product/product.model";

let anyVar: unknown = 12;
let boolean: boolean = anyVar;
(async() => {

    async function delay(time:number){
    const promise = new Promise<boolean>((resolve) => {
        setTimeout(() => {
            resolve(true)
        }, time)
    })

    async function getProducts(){
        const rta = await axios.get<Product[]>('https://api.escuelajs.co/api/v1/products');
        return rta.data
    }
    const products = await getProducts();
    console.log(products.data)
    return promise;
}
const rta = await delay(2000);
})();