import { Component } from '@angular/core';
import { Cart } from '../../service/cart';

@Component({
  selector: 'app-user-cart',
  standalone: false,
  templateUrl: './user-cart.html',
  styleUrl: './user-cart.css'
})
export class UserCart {

constructor(private cart:Cart){}

  products:any[]=[]
  cost=0;
  ngOnInit(){
    this.cart.getCartItems().subscribe((res)=>
    this.products=res
    )
    for(let p of this.products){
      this.cost+=parseInt(p.productPrice);
    }
  }

  result:any;
  pro:any;
  deleteProduct(pid:any){
    this.pro=this.products.find(e=>e.productId==pid)
    this.cost-=parseInt(this.pro.productPrice)
    this.result=this.cart.removeItem(pid);
    alert(this.result)

}

}
