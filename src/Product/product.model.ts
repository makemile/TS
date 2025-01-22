import { Category } from "src/category/category.model";
import { BaseModel } from "src/base.model";

type Sizes = "S" | "M" | "L" | "XL";
interface Product extends BaseModel {
  name: string;
  title: string;
  stock: number;
  size?: Sizes;
  email: string,
  password: number | string,
  category: Category;
}

export { Sizes, Product };
