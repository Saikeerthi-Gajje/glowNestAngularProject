import { Component } from '@angular/core';
import { Cart } from '../../service/cart';
import { Products } from '../../service/products';

@Component({
  selector: 'app-user-dashboard',
  standalone: false,
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboard {
  
  len=0;
  constructor(private cart:Cart, private products:Products){}
  ngDoCheck(){
    this.len=this.cart.getCartLength();
  }
  result:any;
  data:any;
searchnow(){
  this.products.searchProduct(this.data).subscribe((res)=>{
    this.result=res;
    console.log(res);
  })
}

}
