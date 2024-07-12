//nos permite asegurarnos de que una clase tenga una única instancia
export class MyServices {
  static instance: MyServices | null = null;
  private constructor(private name: string) {}

  getName() {
    return this.name;
  }

  static create(name: string) {
    if (MyServices.instance === null) {
      MyServices.instance = new MyServices(name);
    }
    return MyServices.instance;
  }
}

const myService1 = MyServices.create('servicio1');
console.log(myService1.getName());
const myService2 = MyServices.create('servicio2');
console.log(myService2.getName());
