type Sizes = 'S' | 'M' | 'L' | 'XL';
type Product = {
    name: string,
    title: string,
    createdAt: Date,
    stock: number,
    size?: Sizes
}

export {
    Sizes,
    Product,
}