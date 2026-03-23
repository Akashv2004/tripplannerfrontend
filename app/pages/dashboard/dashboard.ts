import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SideNavbar } from '../../navbar/side-navbar/side-navbar';
import { Navbar } from '../../navbar/navbar/navbar';


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule,SideNavbar,Navbar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
 trips:any[]=[];
  totalTrips=0;
  totalExpenses=0;
  totalBookings=0;

  ngOnInit(){
    this.loadData();
  }

  loadData(){

    const trips = localStorage.getItem("trips");
    const expenses = localStorage.getItem("expenses");
    const bookings = localStorage.getItem("bookings");

    this.trips = trips ? JSON.parse(trips) : [];

    this.totalTrips = this.trips.length;

    this.totalExpenses = expenses
      ? JSON.parse(expenses).reduce((sum:any,e:any)=>sum+e.amount,0)
      : 0;

    this.totalBookings = bookings
      ? JSON.parse(bookings).length
      : 0;
  }

  
}
