import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../service/products';
import { Cart } from '../../service/cart';
import { Order } from '../../service/order';

@Component({
  selector: 'app-products-details',
  standalone: false,
  templateUrl: './products-details.html',
  styleUrl: './products-details.css'
})
export class ProductsDetails {

  constructor(private bs: ActivatedRoute, private service: Products, private c: Cart, private order: Order) {

  }


  pid: any; obj: any;
  result: any;
  addNow() {
    this.result = this.c.addtoCart(this.obj);
    alert(this.result)
  }
  product: any;
  selectproduct(obj: any) {
    this.product = obj;
  }

  user: any; username: any;
  address: any; phone: any;
  productobj: any;
  ordernow() {

    if (!this.address || !this.phone) {
      alert("Please fill in both phone number and address.");
      return;
    }

    if (this.phone.toString().length !== 10) {
      alert("Phone number must be 10 digits.");
      return;
    }


    this.productobj = {
      productId: this.obj.productId,
      productName: this.obj.productName,
      productPrice: this.obj.productPrice,
      productImage: this.obj.productImage,
      orderedDate: new Date(),
      username: this.username,
      address: this.address,
      phone: this.phone

    }
    this.result = this.order.placeorder(this.productobj);

    alert(this.result);

  }

  ngOnInit() {

    if (localStorage.getItem("userLogin") != null) {
      this.user = localStorage.getItem("userLogin");
      this.user = JSON.parse(this.user);
      this.username = this.user.username;
    }

    this.pid = this.bs.snapshot.paramMap.get("id");
    console.log("coming from details " + this.pid);
    this.obj = this.service.getProductById(this.pid);
  }


}
