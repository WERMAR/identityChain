import {Routes} from '@angular/router';
import {LoginMetamaskComponent} from "./auth/components/registration-metamask/login-metamask.component";
import {AuthGuard} from "./auth/guard/auth.guard";
import {
    CreateCertificateComponent
} from "./home/institution/components/create-certificate/create-certificate.component";
import {
    ShowInstitutionCertificatesComponent
} from "./home/institution/components/show-certificates/show-institution-certificates.component";
import {AuthComponent} from "./auth/view/auth/auth.component";
import {InstitutionComponent} from "./home/institution/institution.component";
import {CompanyComponent} from "./home/company/company.component";
import {ApplicantComponent} from "./home/applicant/applicant.component";
import {
    ShowPersonalCertificatesComponent
} from "./home/applicant/components/show-personal-certificates/show-personal-certificates.component";
import {ApplicationPortalComponent} from "./home/applicant/components/application-portal/application-portal.component";

export const routes: Routes = [
    {path: 'login', component: AuthComponent},
    {path: 'home/institution', component: InstitutionComponent, canActivate: [AuthGuard]},
    {path: 'home/institution/create', component: CreateCertificateComponent, canActivate: [AuthGuard]},
    {path: 'home/institution/show', component: ShowInstitutionCertificatesComponent, canActivate: [AuthGuard]},
    {path: 'home/company', component: CompanyComponent, canActivate: [AuthGuard]},
    {path: 'home/applicant', component: ApplicantComponent, canActivate: [AuthGuard]},
    {path: 'home/applicant/show', component: ShowPersonalCertificatesComponent, canActivate: [AuthGuard]},
    {path: 'home/applicant/portal', component: ApplicationPortalComponent, canActivate: [AuthGuard]},
    {path: '', redirectTo: '/login', pathMatch: 'full'},
    {path: '**', redirectTo: 'home/institution', pathMatch: 'full'},
];
