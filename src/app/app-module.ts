import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './components/login/login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { AdminView } from './components/admin-view/admin-view';
import { AddProducts } from './components/add-products/add-products';
import { ManageProducts } from './components/manage-products/manage-products';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserDashboard } from './components/user-dashboard/user-dashboard';
import { UserViewProducts } from './components/user-view-products/user-view-products';
import { UserCart } from './components/user-cart/user-cart';
import { UserOrders } from './components/user-orders/user-orders';
import { ProductsDetails } from './components/products-details/products-details';
import { Home } from './components/home/home';
import { AdminHome } from './components/admin-home/admin-home';

@NgModule({
  declarations: [
    App,
    Login,
    AdminDashboard,
    AdminView,
    AddProducts,
    ManageProducts,
    UserDashboard,
    UserViewProducts,
    UserCart,
    UserOrders,
    ProductsDetails,
    Home,
    AdminHome
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
