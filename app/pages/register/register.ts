import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  constructor(private router: Router) {}
  name='';
  email='';
  password='';
  confirmPassword='';

register(){
if(!this.name || !this.email || !this.password || !this.confirmPassword){
  alert("Please fill all the fields");
  return;
}
 const users= JSON.parse(localStorage.getItem("users") || "[]")
 const exists = users.find((u:any)=> u.email==this.email);
 if(exists){
  alert("User already exists")
 }
 const newUser={
  name:this.name,
  email:this.email,
  password:this.password
 };
 users.push(newUser);
 localStorage.setItem("users",JSON.stringify(users));
 alert("Registration successfull")
 this.router.navigate(['/login']);
}
 login(){
  this.router.navigate(['/login']);
 }
}
