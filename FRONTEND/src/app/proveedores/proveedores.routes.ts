import { Routes } from '@angular/router';
import { Proveedores} from './pages/proveedores';

export const proveedoresRoutes: Routes = [
  {
    path: 'proveedores',
    component: Proveedores,
  },
  {
    path: '**',
    redirectTo: 'proveedores'
  }

];

export default proveedoresRoutes;