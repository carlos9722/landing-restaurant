import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./restaurant-front/restaurant-front.routes').then(m => m.restaurantFrontRoutes)
  }
];
