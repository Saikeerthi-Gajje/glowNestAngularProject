import { Component } from '@angular/core';
import { Products } from '../../service/products';
import { Router } from '@angular/router';
import { Cart } from '../../service/cart';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  constructor(private service: Products, private router: Router) { }
  myproducts: any;

  opendetails(pid: any) {
    console.log(pid);
    this.router.navigateByUrl(`/user/details/${pid}`)
  }

  ngOnInit() {
    this.service.getProducts().subscribe((data) => {
      this.myproducts = data;
      console.log(this.myproducts)
    })
  }


}
