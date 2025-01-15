//funciones que lanzan errores
function throError (message:string): never {
    throw  new Error(message)
}

//funciones que no terminan

function infiniteLoop():never {
    while(true){
        console.log('hola')
    }
}

//validaciones exhautivas
//funciones que retornan un error


