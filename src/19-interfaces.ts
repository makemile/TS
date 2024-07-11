export interface Driver{
    database: string;
    password: string;
    port: number;

    connect(): void;
    disconnect(): void;
    isConnected(name: string): boolean;
}

const driver: Driver = {
    database: '',
    password: '',
    port: 23
}

class PostgresDriver implements Driver{
    constructor(
        database:string,
        password: string,
        port: number
    ){}
    connect(): void{
        
    }
}

class OracleDriver implements Driver{
    constructor(
        database:string,
        password: string,
        port: number
    ){}
    
    connect(): void {
        throw new Error("Method not implemented.");
    }
}
