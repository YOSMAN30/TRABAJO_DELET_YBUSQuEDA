export class Car {

    id: string;
    model: string;
    releaseyear : number
    id_cliente: number;
    nombre_cliente: string;
    apellido_cliente: string;
    correo_cliente: string;
    telefono_cliente: string;
    estado_cliente: string;
    
    constructor(car: Partial<Car>) {
        Object.assign(this, car);
    }

}
