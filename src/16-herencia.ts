export class Animal {
  constructor(public name: string) {}
  move() {
    console.log("Moving along");
  }
  greeting(){
    return `hello, I'm ${this.name}`
  }
}

export class Dog extends Animal{

    constructor(public owner:string, public name:string){super(name);}
    woof(times:number): void{
        for(let index = 0; index < times; index++){
            console.log('woof')
        }
    }

}

const fifi = new Animal('fifi');
fifi.move();
const cheis = new Dog('cheis', 'perro');
cheis.move();
cheis.woof(5);


