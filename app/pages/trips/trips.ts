import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SideNavbar } from '../../navbar/side-navbar/side-navbar';
import { Navbar } from '../../navbar/navbar/navbar';

@Component({
  selector: 'app-trips',
  standalone: true,
  imports: [FormsModule, CommonModule, SideNavbar, Navbar],
  templateUrl: './trips.html',
})
export class Trips implements OnInit {

  trips: any[] = [];
  expenses: any[] = [];
  bookings: any[] = [];

  loadall() {
    this, this.loadTrips();
    const e = localStorage.getItem("expenses");
    this.expenses = e ? JSON.parse(e) : [];
    const b = localStorage.getItem("bookings");
    this.bookings = b ? JSON.parse(b) : [];
  }

  title: string = "";
  destination: string = "";
  date: string = "";


  ngOnInit() {
    this.loadall();
  }

  // LOAD
  loadTrips() {
    const data = localStorage.getItem("trips");
    this.trips = data ? JSON.parse(data) : [];
  }

  // ADD
  addTrip() {

    if (!this.title || !this.destination || !this.date) {
      alert("Please fill all fields");
      return;
    }

    const newTrip = {
      id: Date.now(),
      title: this.title,
      destination: this.destination,
      date: this.date,
      status: "Planned"
    };

    this.trips.push(newTrip);
    localStorage.setItem("trips", JSON.stringify(this.trips));

    // reset
    this.title = "";
    this.destination = "";
    this.date = "";
  }

  // DELETE
  deleteTrip(id: number) {
    this.trips = this.trips.filter(t => t.id !== id);
    localStorage.setItem("trips", JSON.stringify(this.trips));
  }

  // STATUS CHANGE
  toggleStatus(trip: any) {
    trip.status = trip.status === "Planned" ? "Completed" : "Planned";
    localStorage.setItem("trips", JSON.stringify(this.trips));
  }

  getTripExpenses(tripId: number) {
    return this.expenses.filter(e => e.tripID === tripId);
  }

  getTripBookings(tripId: number) {
    return this.bookings.filter(b => b.tripID === tripId);
  }

}
