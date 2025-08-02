import { Component } from '@angular/core';
import { Order } from '../../service/order';

@Component({
  selector: 'app-user-orders',
  standalone: false,
  templateUrl: './user-orders.html',
  styleUrl: './user-orders.css'
})
export class UserOrders {

  constructor(private order:Order){}

  products:any;user:any;username:any;

  ngOnInit(){
      this.user=localStorage.getItem("userLogin");
      this.user=JSON.parse(this.user);
      this.username=this.user.username;

      this.order.getOrderByUsername(this.username).subscribe((res)=>{
          this.products=res;
          
      })
  }

}
