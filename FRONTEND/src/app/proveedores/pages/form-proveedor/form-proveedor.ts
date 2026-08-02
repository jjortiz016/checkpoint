import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute,Router, RouterLink } from '@angular/router';
import { Proveedor } from '../../interfaces/proveedor-inteface';
import { ProveedoresService } from '../../services/proveedores-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-proveedor',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './form-proveedor.html',
  styles: ``,
})
export class FormProveedor {
  formulario: FormGroup;
  editando = false;
 proveeedorId: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private proveedoresService: ProveedoresService,
  ) {
    this.formulario = this.fb.group({
      //_id: [''],
      codigo: ['', Validators.required],
      nombreComercial: ['', Validators.required],
      nit: ['', Validators.required],
      digito_verificacion: [''],
      direccion: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contactoProveedor: [''],
      ActividadEconomica: [''],
    });
  }

  ngOnInit(): void {
    this.loadProveedor();
  }

  saveProveedor() {
    if (this.editando == false) { //si editando es false ejecuta el create
      if (this.formulario.valid) {
        const proveedor: Proveedor = this.formulario.value;
        //delete proveedor._id;
        this.proveedoresService.createProveedor(proveedor).subscribe({
          next: () => {
            Swal.fire({
              title: 'Éxito',
              text: 'Proveedor almacenado correctamente',
              icon: 'success',
              confirmButtonText: 'Aceptar',
            }).then(() => {
              this.router.navigate(['/proveedores']);
            });
          },
          error: (err) => {
            console.error(err);
            Swal.fire({
              title: 'Error',
              text: 'No se pudo almacenar el proveedor',
              icon: 'error',
              confirmButtonText: 'Aceptar',
            });
          },
        });
      } else{
         this.formulario.markAllAsTouched();

         return;
      }
    }else{ // si el editando es true  ejecuta el update, el editando se pone en true si biene un parametro en la url
      if (this.formulario.valid) {
        const proveedor: Proveedor = this.formulario.value;
        //delete proveedor._id;
        this.proveedoresService.updateProveedor(this.proveeedorId,proveedor).subscribe({
          next: () => {
            Swal.fire({
              title: 'Éxito',
              text: 'Proveedor fue modificado  correctamente',
              icon: 'success',
              confirmButtonText: 'Aceptar',
            }).then(() => {
              this.router.navigate(['/proveedores']);
            });
          },
          error: (err: any) => {
            console.error(err);
            Swal.fire({
              title: 'Error',
              text: 'No se pudo modificar  el proveedor',
              icon: 'error',
              confirmButtonText: 'Aceptar',
            });
          },
        });
      } else{
         this.formulario.markAllAsTouched();

         return;
      }


    }
  }
  /*El metodo loadPreveedor carga con el ngOnInit por defecto pero valida si biene parametro en la url
  si viene el parametro es porque se esta editando el proveedor y se carga el formulario con los datos del proveedor
  */
  loadProveedor(): void{
    this.activatedRoute.params.subscribe((params) => {
      this.proveeedorId = params['id'];
      console.log("editando: ",this.editando);

      if(this.proveeedorId){
        console.log("proveedorID", this.proveeedorId)
        this.editando = true;
        console.log("editando si ya esta el id: ",this.editando);
        this.proveedoresService.getProveedorByid(this.proveeedorId).subscribe({
          next: (proveedor) => {
            console.log("traidda del proveedor",proveedor);
            this.formulario.patchValue(proveedor);
          },
          error: (err) => {
            console.error(err);
          },
        });   
      } else{
        this.editando = false;
      }
    });

    
  }
}
