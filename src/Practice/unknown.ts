let anyVar: any;

anyVar = true;
anyVar = undefined;
anyVar = null;

const typeData =  (anyVar : string): unknown => {
    return anyVar.length;
}