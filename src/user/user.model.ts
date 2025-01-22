import { BaseModel } from "src/base.model";

export enum Roles {
    ADMIN = "admin",
    SELLER = "seller",
    CUSTOMER = "customer",
  }
  
  export interface User extends BaseModel {
    userName: string;
    role: Roles;
  };
  