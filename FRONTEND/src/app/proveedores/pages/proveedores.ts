import { Component, inject, OnInit, ChangeDetectorRef} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProveedoresService } from '../services/proveedores-service';
import {Proveedor} from '../interfaces/proveedor-inteface';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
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

  deleteProveedor(proveedor: Proveedor){
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Quieres eliminar el proveedor ${proveedor.nombreComercial}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.proveedorService.deleteProveedor(proveedor._id!).subscribe({ //usar el operador non-null assertion (!) para indicar que el _id existe en ese contexto
          next: () => {
            Swal.fire({
              title: 'Eliminado',
              text: 'El proveedor ha sido eliminado.',
              icon: 'success'
            });
            this.cargarProveedores(); // Recargar la lista de proveedores
          },
          error: (err) => {
            console.error(err);
            Swal.fire({
              title: 'Error',
              text: 'No se pudo eliminar el proveedor.',
              icon: 'error'
            });
          }
        });
      }
      })
  }
  

}