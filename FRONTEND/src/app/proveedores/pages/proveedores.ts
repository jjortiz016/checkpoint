import { Component, inject, OnInit, ChangeDetectorRef} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProveedoresService } from '../services/proveedores-service';
import {Proveedor} from '../interfaces/proveedor-inteface';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-proveedores',
  imports: [RouterLink, CommonModule],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css'
})
export class Proveedores implements OnInit {
  proveedorService = inject(ProveedoresService);
  cdr = inject(ChangeDetectorRef);

  proveedores: Proveedor[] = [];
  
  ngOnInit() {
    this.cargarProveedores();
  }
  
  cargarProveedores() {
    this.proveedorService.getProveedores().subscribe(data => {
      this.proveedores = data;
      //console.log('proveedores', this.proveedores);
      this.cdr.detectChanges(); //la tabla no cargaba, para forzar a Angular a renderizar y actualizar la tabla tan pronto como lleguen los datos.
    });
  }
  

}