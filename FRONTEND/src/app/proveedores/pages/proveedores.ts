import { Component, inject} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProveedoresService } from '../services/proveedores-service';
import {Proveedor} from '../interfaces/proveedor-inteface';
@Component({
  selector: 'app-proveedores',
  imports: [RouterLink],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css'
})
export class Proveedores {
  proveedorService = inject(ProveedoresService);

  proveedores: Proveedor[] = [];
  
  constructor() {
    this.cargarProveedores();
  }
  
  cargarProveedores() {
    this.proveedorService.getProveedores().subscribe(data => {
      this.proveedores = data;
      console.log('proveedores',this.proveedores)
    });
  }

}