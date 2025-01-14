import {Component} from '@angular/core';
import {MatTabsModule} from "@angular/material/tabs";
import {InstitutionComponent} from './institution/institution.component';
import {ApplicantComponent} from './applicant/applicant.component';
import {CompanyComponent} from './company/company.component';
import {UserService} from "../services/user.service";
import {Router} from "@angular/router";
import {MatIcon} from "@angular/material/icon";
import {MatButtonModule} from "@angular/material/button";
import {BlockchainService} from "../services/blockchain.service";

@Component({
    selector: 'app-home',
    imports: [MatTabsModule, MatIcon, MatButtonModule, InstitutionComponent, ApplicantComponent, CompanyComponent],
    standalone: true,
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
})
export class HomeComponent {

    constructor(private readonly blockchainService: BlockchainService, private readonly userService: UserService, private router: Router) {

    }

    onLogout() {
        this.userService.resetCurrentWalletAddress();
        this.router.navigateByUrl('/login');
    }
}
