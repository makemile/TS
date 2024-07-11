export class Animal {
  constructor(protected name: string) {}
  move() {
    console.log("Moving along");
  }
  greeting() {
    return `hello, I'm ${this.name}`;
  }

  protected poot() {
    return "hola!!!";
  }
}

export class Dog extends Animal {
  constructor(public owner: string, public name: string) {
    super(name);
  }
  woof(times: number): void {
    for (let index = 0; index < times; index++) {
      console.log(`woof! ${this.name}`);
    }
    this.poot
  }
}

const fifi = new Animal("fifi");
fifi.move();
const cheis = new Dog("cheis", "perro");
cheis.move();
cheis.woof(5);
cheis.name = "pepe";
cheis.woof(1);
