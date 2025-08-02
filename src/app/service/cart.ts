import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  
  cart:any[]=[

  ]
  addtoCart(obj:any){
    this.cart.push(obj);
    return "added to cart";
  }
  getCartLength(){
    return this.cart.length; //to get the length of the cart items
  }
  getCartItems(){
    return of(this.cart);
  }
  index:any;

  removeItem(pid:any){
    this.index=this.cart.findIndex(e=>e.productId==pid)
    if(this.index!=-1){
      this.cart.splice(this.index,1)
      return "Item deleted successfully"
    }
    else{
      return "item is not added to cart"
    }
  }

}
