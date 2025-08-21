import { Routes } from '@angular/router';
import { PageComponent } from './page/page.component';

export const routes: Routes = [
  {
    path: 'test',
    loadComponent: () => import('./page/page.component').then(c => c.PageComponent)
  }
];
