"use strict";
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
const personaInterface = {
    nombre: "Julian",
    edad: 30,
};
const alumnoInterface = {
    nombre: "Julian",
    edad: 30,
    dni: "123456789",
    curso: "logic",
};
;
;
const logger = (variable) => {
    console.log(variable);
};
const variable = { variable: 'estos es string' };
//# sourceMappingURL=Practice.js.map