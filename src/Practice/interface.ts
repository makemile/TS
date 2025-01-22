type Sizes = 's' | 'm' | 'l' | 'xl';
type Product = {
    id: string | number,
    title: string,
    createdAt: string,
    stock:number,
    size: Sizes
}

const product : Product[] = [];

product.push({
    id: 1,
    title: 'hghg',
    createdAt: '11/08/1992',
    stock:40,
    size: 'l'
})