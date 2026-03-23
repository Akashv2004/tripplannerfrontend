import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SideNavbar } from '../../navbar/side-navbar/side-navbar';
import { Navbar } from '../../navbar/navbar/navbar';

@Component({
  selector: 'app-expenses',
  imports: [FormsModule,CommonModule,SideNavbar,Navbar],
  templateUrl: './expenses.html',
  styleUrl: './expenses.css',
})
export class Expenses implements OnInit {
expenses: any[] = [];
trips:any[]=[];
selectedTripId:number=0;

  name: string = "";
  amount: number = 0;
  category: string = "";
  total: number = 0;

  ngOnInit() {
    this.loadExpenses();
    this.loadTrips();
  }

  loadTrips(){
    const data = localStorage.getItem("trips");
    this.trips = data ? JSON.parse(data) : [];
  }

  // LOAD
  loadExpenses() {
    const data = localStorage.getItem("expenses");
    this.expenses = data ? JSON.parse(data) : [];
    this.calculateTotal();
  }

  // ADD
  addExpense() {

    if (!this.name || !this.amount || !this.category) {
      alert("Fill all fields");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: this.name,
      amount: this.amount,
      category: this.category,
      tripID:this.selectedTripId
    };

    this.expenses.push(newExpense);
    localStorage.setItem("expenses", JSON.stringify(this.expenses));

    this.name = "";
    this.amount = 0;
    this.category = "";

    this.calculateTotal();
  }

  // DELETE
  deleteExpense(id: number) {
    this.expenses = this.expenses.filter(e => e.id !== id);
    localStorage.setItem("expenses", JSON.stringify(this.expenses));
    this.calculateTotal();
  }

  // TOTAL
  calculateTotal() {
    this.total = this.expenses.reduce((sum, e) => sum + e.amount, 0);
  }
}
