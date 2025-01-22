import { BaseModel } from "src/base.model";
import { Product } from "src/Product/product.model";
import { User } from "src/user/user.model";


export interface Order extends BaseModel {
    products: Product[],
    user: User
}