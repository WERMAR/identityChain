import {Component} from '@angular/core';
import {MatCardModule} from "@angular/material/card";
import {MatFabButton} from "@angular/material/button";
import {MatIcon, MatIconModule} from "@angular/material/icon";
import {MatLabel} from "@angular/material/form-field";
import {Router} from "@angular/router";

@Component({
    selector: 'app-applicant',
    imports: [MatCardModule, MatFabButton, MatIconModule, MatLabel],
    standalone: true,
    templateUrl: './applicant.component.html',
    styleUrl: './applicant.component.css'
})
export class ApplicantComponent {

    constructor(private readonly router: Router) {
    }

    onShowCertificates() {
        this.router.navigateByUrl("/home/applicant/show");
    }

    onShowPortal() {
        this.router.navigateByUrl("/home/applicant/portal");
    }
}
