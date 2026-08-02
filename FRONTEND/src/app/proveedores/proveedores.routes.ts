import { Routes } from '@angular/router';
import { Proveedores} from './pages/proveedores';
import { FormProveedor} from './pages/form-proveedor/form-proveedor';

export const proveedoresRoutes: Routes = [
  {
    path: '',
    component: Proveedores,
  },
  {
    path: 'form-proveedor',
    component: FormProveedor,
  },
  {
    path: 'form-proveedor/:id',
    component: FormProveedor,
  },

 {
    path: '**',
    redirectTo: ''
  }

];

export default proveedoresRoutes;