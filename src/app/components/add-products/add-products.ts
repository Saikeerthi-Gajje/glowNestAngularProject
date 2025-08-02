import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Products } from '../../service/products';

@Component({
  selector: 'app-add-products',
  standalone: false,
  templateUrl: './add-products.html',
  styleUrl: './add-products.css'
})
export class AddProducts {

  productForm: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder, private service: Products) {
    this.productForm = this.fb.group({
      productId: ['', Validators.required],
      productName: ['', Validators.required],
      productDescription: ['', Validators.required],
      productCategory: ['', Validators.required],
      productPrice: ['', Validators.required],
      productImage: ['', Validators.required]
    })
  }
  result: any;
  
  submitProduct() {
  const form = this.productForm.value;

  if (!form.productId) {
    alert("Please enter the Product ID.");
    return;
  }

  if (!form.productName) {
    alert("Please enter the Product Name.");
    return;
  }

  if (!form.productDescription) {
    alert("Please enter the Product Description.");
    return;
  }

  if (!form.productCategory) {
    alert("Please enter the Product Category.");
    return;
  }

  if (!form.productPrice) {
    alert("Please enter the Product Price.");
    return;
  }

  if (!form.productImage) {
    alert("Please enter the Product Image URL.");
    return;
  }

  // If all fields are filled
  console.log(this.productForm.value);
  this.result = this.service.addProducts(this.productForm.value);
  alert("Product added successfully!");
}


}
