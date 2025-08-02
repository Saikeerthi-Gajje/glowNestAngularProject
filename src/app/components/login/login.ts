import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginForm:FormGroup = new FormGroup({})
  constructor(private fb:FormBuilder, private r:Router){
    this.loginForm=this.fb.group({
      username:['', Validators.required],
      password:['', Validators.required]
    })  
  }
  reqpwd:any;
  checkLogin(){
    console.log(this.loginForm.value)
    if(this.loginForm.value.username=="admin"&&this.loginForm.value.password=="12345"){
      localStorage.setItem("dashboardLogin",JSON.stringify(this.loginForm.value))
      this.r.navigateByUrl("admin/adminhome")
    }
    else{
      this.reqpwd=this.loginForm.value.username.slice(0,3)+"123"
      if(this.reqpwd==this.loginForm.value.password){
        localStorage.setItem("userLogin",JSON.stringify(this.loginForm.value))
        this.r.navigateByUrl("user/home")
      }
    
    }
  }
}
