import { Component } from '@angular/core';
import {MatTabsModule} from "@angular/material/tabs";
import { InstitutionComponent } from './institution/institution.component';
import { ApplicantComponent } from './applicant/applicant.component';
import { CompanyComponent } from './company/company.component';

@Component({
  selector: 'app-home',
  imports: [MatTabsModule, InstitutionComponent, ApplicantComponent, CompanyComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
