import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  constructor(private router: Router) { }
username:string='';
ngOnInit(){
 const user=localStorage.getItem("currentUser");
 if(user){
  const parsed =JSON.parse(user);
  this.username=parsed.name;
 }
}
logout(){
  localStorage.removeItem("currentUser");
  this.router.navigate(['/login']);
}
}
