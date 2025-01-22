import { User, Roles } from "./enum";
//Reutilizar funciones genéricas
//Mejorar la legibilidad del código
// captura multiples argumentos en un solo parametro
//diferencia entre rest y spread : depende del contexto... rest agrupa elementos en una variable, spread: expande elementos desde una variable.
const currentUser: User = {
  userName: "nico",
  role: Roles.CUSTOMER,
};

export const checkAdminRole = (...roles: string[]): boolean => {
  if (roles.includes(currentUser.role)) {
    return true;
  }
  return false;
};
const rta = checkAdminRole(Roles.ADMIN, Roles.SELLER, Roles.CUSTOMER);
console.log(rta);
