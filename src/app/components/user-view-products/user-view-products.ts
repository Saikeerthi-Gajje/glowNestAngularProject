import { Component } from '@angular/core';
import { Products } from '../../service/products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-view-products',
  standalone: false,
  templateUrl: './user-view-products.html',
  styleUrl: './user-view-products.css'
})
export class UserViewProducts {

    constructor(private service:Products,private router:Router){}
    myproducts:any;

    opendetails(pid:any){
      console.log(pid);
      this.router.navigateByUrl(`/user/details/${pid}`)
    }

    ngOnInit(){
        this.service.getProducts().subscribe((data)=>{
          this.myproducts=data;
          console.log(this.myproducts)
        })
    }

}
