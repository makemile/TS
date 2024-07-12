import { Animal } from "./16-herencia";
import { Dog } from "./16-herencia";


const animal = new Animal('elite');
animal.greeting();

const cheis = new Dog('cheis','nico');

cheis.greeting();
cheis.woof(2);
