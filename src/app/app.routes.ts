import {Routes} from '@angular/router';
import {LoginMetamaskComponent} from "./auth/components/registration-metamask/login-metamask.component";
import {HomeComponent} from './home/home.component';
import {AuthGuard} from "./auth/guard/auth.guard";
import {
    CreateCertificateComponent
} from "./home/institution/components/create-certificate/create-certificate.component";
import {ShowCertificatesComponent} from "./home/institution/components/show-certificates/show-certificates.component";

export const routes: Routes = [
    {path: 'login', component: LoginMetamaskComponent},
    {path: 'home', component: HomeComponent, canActivate: [AuthGuard]},
    {path: 'home/institution/create', component: CreateCertificateComponent, canActivate: [AuthGuard]},
    {path: 'home/institution/show', component: ShowCertificatesComponent, canActivate: [AuthGuard]},
    {path: '', redirectTo: '/login', pathMatch: 'full'},
    {path: '**', redirectTo: 'home', pathMatch: 'full'},
];
