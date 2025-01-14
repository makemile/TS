enum Roles {
  ADMIN = "admin",
  SELLER = "seller",
  CUSTOMER = "customer",
}

type User = {
  userName: string;
  role: Roles;
};

const nicoUser: User = {
  userName: "nico",
  role: Roles.CUSTOMER,
};
