const parseString = (input:string| string[]): string | string[] => {
    if(Array.isArray(input)){
      return input.join('');
    } else {
      return input.split('');
    }
  }