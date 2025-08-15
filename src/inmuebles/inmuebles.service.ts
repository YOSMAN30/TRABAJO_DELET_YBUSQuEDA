import { Injectable } from '@nestjs/common';
import { CreateInmuebleDto } from './dto/create-inmueble.dto';


import { Inmueble } from './entities/inmueble.entity';

@Injectable()
export class InmueblesService {
  
  
  private inmuebles: Inmueble[] = [
   new Inmueble(1, 'Casa', 'Calle Falsa 123', 150000, 'Disponible', 1),
    new Inmueble(2, 'Departamento',  'Avenida Siempre Viva 456', 80000, 'Disponible' ,1),
    new Inmueble(3, 'Local Comercial', 'Boulevard de los Sueños Rotos 789', 120000, 'No Disponible', 2),
];


  create(createInmuebleDto: CreateInmuebleDto) {
    return 'This ; action adds a new inmueble';
  }

  findAll() {
    return this.inmuebles;
  }

  findOne(id: number) {
    return this.inmuebles.find(function(inmueble) {
      return inmueble.id  == id;
    })
  }
   
  

  remove(id: number) {
    this.inmuebles = this.
                 inmuebles.
                 filter(function(inmueble){
         return inmueble.id !== id
  })
}
//arreglos

}