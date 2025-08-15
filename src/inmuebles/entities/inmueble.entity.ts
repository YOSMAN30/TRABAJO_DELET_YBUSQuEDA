export class Inmueble {  
    
   

    //metodo constructor:
    //metodo que se ejecuta automaticamente al crear un 
    //objeto:new 
    //sirve para dar valores iniciales
    //a los atributos de clase 
    constructor(
         private _id:number,
    private _tipo_propiedad: string,
    private _direccion_propiedad: string,
    private _precio_propiedad: number,
    private _estado_propiedad: string,
    private readonly _id_agente: number,

    ){}


         //metodos accesores: 
         //getters y setters
         //permiten acceder a los atributos privados
         //de la clase
    
         public get id() {
              return this.id;
         }
    
         public set id(value: number) {
              this._id = value;
         }
    
         public get tipo_propiedad() {
              return this.tipo_propiedad;
         }
    
         public set tipo_propiedad(value: string) {
              this.tipo_propiedad = value;
         }
    
         public get direccion_propiedad() {
              return this.direccion_propiedad;
         }
    
         public set direccion_propiedad(value: string) {
              this.direccion_propiedad = value;
         }
    
         public get precio_propiedad() {
              return this.precio_propiedad;
         }
    
         public set precio_propiedad(value: number) {
              this.precio_propiedad = value;
         }
    
         public get estado_propiedad() {
              return this.estado_propiedad;
         } 
            public set estado_propiedad(value: string) {
                this.estado_propiedad = value;
            }   

            public get id_agente() {
                return this.id_agente;
            }

            public set id_agente(value: number) {
                this.id_agente = value;
    }

}