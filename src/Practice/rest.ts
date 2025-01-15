import { User, Roles } from "./enum";
//Reutilizar funciones genéricas
//Mejorar la legibilidad del código
//se usa para roles 
const currentUser: User = {
  userName: "nico",
  role: Roles.CUSTOMER,
};

export const checkAdminRole = () => {
  if (currentUser.role === Roles.ADMIN) {
    return true;
  }
  return false;
};
const rta = checkAdminRole();
console.log(rta)