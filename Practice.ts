/**
 * programnacion orientada a objetos:
 * 1. encapsulamiento: tratar que solo se puedan modificar las propiedades  de tu clase utilizando los metodos
 * que uno maneja.
 * 2. herencia: es hacer extend de las propiedades de una clase, agregando super al constructor padre
 * abstraccion
 * 3. polimorfismo: la capcidad de que algo se comporte de manera diferente de acuerdo al contexto donde este ubicado
 * 4. shape: forma, estrucutra exacta.
 *
 * class VS interface:
 * class: siempre tiene las misma cosa, es un molde.
 * interface: construimos la estructrua , no se puede romper
 */


interface PersonaInterface {
  nombre: string;
  edad: number;
  dni: string;
}

interface AlumnoInterface extends PersonaInterface {
  curso: string;
}

const personaInterface: Partial<PersonaInterface> = {
  nombre: "Julian",
  edad: 30,
};

const alumnoInterface: AlumnoInterface = {
  nombre: "Julian",
  edad: 30,
  dni: "123456789",
  curso: "logic",
};

interface cursos 
    {
        nombre: string;
        duracion: number;
    };

//respetar la jerarquia
interface GentlemandProg {
    nombre: string;
    edad: number;
    dni: string;
    cursos: cursos[];
};

interface GenericType<T> {
    variable: T;
    otravAriable: string;
}

const logger = (variable: string) => {
  console.log(variable)
  }

const variable: GenericType<number> = {variable: 'estos es string'}


