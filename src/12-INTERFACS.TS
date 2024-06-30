//describir
type Sizes = 'S' | 'M' | 'L';
// instrucciones de type para reutilizarlo, puedo definir tipos primitivos, no se pueden extender
// una intrerfaces necesita todo un cuerpo, no puedo crear tipos directos en una sola linea. Se puede extender...
interface Product  {
    id: string  | number;
    title: string;
    createdAT: Date;
    stock: number;
    sizes?: Sizes
};

const products: Product[] =  [];

products.push({
    id: 1,
    title: 'blaizer',
    createdAT:  new Date(),
    stock: 40,
    sizes: 'S',
});

const addProduct = (data:Product) => {
    products.push(data)
}