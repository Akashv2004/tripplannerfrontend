import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bookings',
  imports: [FormsModule,CommonModule],
  templateUrl: './bookings.html',
  styleUrl: './bookings.css',
})
export class Bookings {
bookings: any[] = [];
trips:any[]=[];
selectedTripId:number=0;

  title: string = "";
  type: string = "";
  date: string = "";

  ngOnInit() {
    this.loadBookings();
    this.loadTrips();
  }

  loadTrips(){
    const data = localStorage.getItem("trips");
    this.trips = data ? JSON.parse(data) : [];
  }

  // LOAD
  loadBookings() {
    const data = localStorage.getItem("bookings");
    this.bookings = data ? JSON.parse(data) : [];
  }

  // ADD
  addBooking() {

    if (!this.title || !this.type || !this.date) {
      alert("Fill all fields");
      return;
    }

    const newBooking = {
      id: Date.now(),
      title: this.title,
      type: this.type,
      date: this.date,
      status: "Confirmed",
      tripID:this.selectedTripId
    };

    this.bookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(this.bookings));

    // reset
    this.title = "";
    this.type = "";
    this.date = "";
    this.selectedTripId=0;
  }

  // DELETE
  deleteBooking(id: number) {
    this.bookings = this.bookings.filter(b => b.id !== id);
    localStorage.setItem("bookings", JSON.stringify(this.bookings));
  }

  // TOGGLE STATUS
  toggleStatus(booking: any) {
    booking.status = booking.status === "Confirmed" ? "Pending" : "Confirmed";
    localStorage.setItem("bookings", JSON.stringify(this.bookings));
  }
}
