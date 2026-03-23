import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Trips } from './pages/trips/trips';
import { Expenses } from './pages/expenses/expenses';
import { Bookings } from './pages/bookings/bookings';

export const routes: Routes = [
    {path:'',component:Login},
    {path:'login',component:Login},
    {path:'register',component:Register},
    {path:'dashboard',component:Dashboard},
    {path:'trips',component:Trips},
    {path:'expenses',component:Expenses},
    {path:'bookings',component:Bookings},
    {path:'**',redirectTo:'login'}
];
