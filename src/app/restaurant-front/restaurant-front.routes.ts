import { Routes } from "@angular/router";
import { RestaurantFrontLayoutComponent } from "./layouts/restaurant-layout/restaurant-front-layout.component";
import { HomePageComponent } from "./pages/home-page/home-page.component";
import { NotFoundPageComponent } from "./pages/not-found-page/not-found-page.component";

export const restaurantFrontRoutes: Routes = [
  {
    path: '',
    component: RestaurantFrontLayoutComponent,

    children: [
      {
        path: '',
        component: HomePageComponent
      },
      {
        path: 'not-found',
        component: NotFoundPageComponent,
      },

    ]
  },

  {
    path: '**',
    redirectTo: '',
  }


];

export default restaurantFrontRoutes;
