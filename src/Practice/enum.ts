export enum Roles {
  ADMIN = "admin",
  SELLER = "seller",
  CUSTOMER = "customer",
}

export type User = {
  userName: string;
  role: Roles;
};

export const nicoUser: User = {
  userName: "nico",
  role: Roles.CUSTOMER,
};
