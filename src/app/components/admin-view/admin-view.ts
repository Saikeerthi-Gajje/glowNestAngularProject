import { Component } from '@angular/core';
import { Products } from '../../service/products';

@Component({
  selector: 'app-admin-view',
  standalone: false,
  templateUrl: './admin-view.html',
  styleUrl: './admin-view.css'
})
export class AdminView {

   constructor(private service:Products){}
    myproducts:any;

    ngOnInit(){
        this.service.getProducts().subscribe((data)=>{
          this.myproducts=data;
          console.log(this.myproducts)
        })
    }
}
