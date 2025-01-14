import {Component} from '@angular/core';
import {MatExpansionModule} from '@angular/material/expansion';
import {Router} from "@angular/router";
import {MatButtonModule} from "@angular/material/button";

@Component({
    selector: 'app-institution',
    imports: [MatExpansionModule, MatButtonModule],
    standalone: true,
    templateUrl: './institution.component.html',
    styleUrl: './institution.component.css'
})
export class InstitutionComponent {
    constructor(private router: Router) {
    }

    onclick() {
        console.log("Klickt");
        this.router.navigateByUrl("/login");
    }

    onCreateCertificate() {
        this.router.navigateByUrl("home/institution/create")
    }

    onShowCertificates() {
        this.router.navigateByUrl("home/institution/show");
    }
}
