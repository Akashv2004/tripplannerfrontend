import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNavbar } from './navbar/side-navbar/side-navbar';
import { Navbar } from './navbar/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,SideNavbar,Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TripplannerF');
}
