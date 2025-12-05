import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Servicios } from './components/servicios/servicios';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';


export const routes: Routes = [
    { path:'dashboard', component: Dashboard },
    { path:'login', component: Login },
    { path:'home', component: Home },
    { path:'servicios', component: Servicios },
    { path:'', redirectTo: 'home', pathMatch: 'full' }
    
];
