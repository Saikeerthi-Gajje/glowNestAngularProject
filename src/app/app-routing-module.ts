import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './components/login/login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { AddProducts } from './components/add-products/add-products';
import { AdminView } from './components/admin-view/admin-view';
import { ManageProducts } from './components/manage-products/manage-products';
import { UserDashboard } from './components/user-dashboard/user-dashboard';
import { UserViewProducts } from './components/user-view-products/user-view-products';
import { UserCart } from './components/user-cart/user-cart';
import { UserOrders } from './components/user-orders/user-orders';
import { ProductsDetails } from './components/products-details/products-details';
import { Home } from './components/home/home';
import { AdminHome } from './components/admin-home/admin-home';

const routes: Routes = [
  { path: "", component: Login },
  {
  
    path: "admin", component: AdminDashboard,
    children: [
      {path:"adminhome", component: AdminHome},
      { path: "add", component: AddProducts },
      { path: "view", component: AdminView },
      { path: "manage", component: ManageProducts }
    ]
  },
  {
    path: "user", component: UserDashboard,
    children: [

      { path: "home", component: Home },
      { path: "view", component: UserViewProducts },
      { path: "cart", component: UserCart },
      { path: "orders", component: UserOrders },
      { path: "details/:id", component: ProductsDetails },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
