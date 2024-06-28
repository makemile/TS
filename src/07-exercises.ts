let nombre: string;
nombre = "Miguelo";
let edad: number;
edad = 30;
const PERSONAJE: {} = {
  nombre: nombre,
  edad: edad,
};

interface superHero {
  nombre: string;
  poderes: string[]; /*un array de string*/
}

(()=>{

    const calcTotal = (prices:number[]):number => {
        let total = 0;
        prices.forEach((item) => {
            total += item;
        });
        return total;
    };

    /*cuando escribimos una funcion que no queremos que retorne nada, usamos el void, pasandolo como parametro en la functon
    asi , cuando intentemos retornar . nos arrojara un warning en caso contrario le pasamos el tipo de dato que queremos que retorne*/
    const printTotal = (prices:number[]): void => {
        const rta = calcTotal(prices);
    }

    printTotal([1,2,3,4])
    

})();
