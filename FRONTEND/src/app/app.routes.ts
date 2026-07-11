import { Routes } from '@angular/router';
import { HomePage } from './shared/pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'proveedores',
    loadChildren: () => import('./proveedores/proveedores.routes'), // todo loque venga despues de proveedores lo maneja este archivo de rutas.
  },
  {
    path: '**',
    redirectTo: '',
  },
];
