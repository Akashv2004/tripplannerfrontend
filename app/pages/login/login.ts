import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';

  constructor(private router: Router) { }

  login() {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: any) => u.email == this.email && u.password == this.password);
    if (!user) {
      alert("Invalid Credentials");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Login successfull")
    this.router.navigate(['/dashboard']);
  }

  signup() {
    this.router.navigate(['/register']);
  }
}
