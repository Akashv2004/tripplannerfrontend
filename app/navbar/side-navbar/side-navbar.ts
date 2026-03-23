import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-side-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-navbar.html',
  styleUrl: './side-navbar.css',
})
export class SideNavbar {
  constructor(private router:Router){}
 
dashboard(){
this.router.navigate(['/dashboard']);
}
trips(){
  this.router.navigate(['/trips'])
}
expenses(){
  this.router.navigate(['/expenses'])
}
bookings(){
  this.router.navigate(['/bookings'])
}

}
