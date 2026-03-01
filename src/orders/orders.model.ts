import { BaseModel } from "../base.model";;
import { Product } from "../Product/product.model";
import { User } from "../user/user.model";


export interface Order extends BaseModel {
    products: Product[],
    user: User
}