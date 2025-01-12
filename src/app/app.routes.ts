import { Routes } from '@angular/router';
import {RegistrationMetamaskComponent} from "./auth/components/registration-metamask/registration-metamask.component";
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' }, 
    { path: 'login', component: RegistrationMetamaskComponent },         
    { path: 'home', component: HomeComponent },          
];
