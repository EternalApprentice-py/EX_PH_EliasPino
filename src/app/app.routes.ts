import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/publicaciones',
    pathMatch: 'full',
  },
  {
    path: 'publicaciones',
    loadComponent: () => import('./publicaciones/publicaciones.component').then(m => m.PublicacionesComponent)
  },
  {
    path: 'crear-avisos',
    loadComponent: () => import('./crear-avisos/crear-avisos.component').then(m => m.CrearAvisosComponent)
  }
];