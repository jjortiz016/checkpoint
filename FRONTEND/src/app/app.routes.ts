import { Routes } from '@angular/router';
import { HomePage } from './shared/pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'proveedores',
    loadChildren: () => import('./proveedores/proveedores.routes'),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
