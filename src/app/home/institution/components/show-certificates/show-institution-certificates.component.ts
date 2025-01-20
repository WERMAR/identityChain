import {Component} from '@angular/core';
import {BlockchainService} from "../../../../services/blockchain.service";
import {Certificate} from "../../../../model/certificate.model";
import {MatCard, MatCardContent} from "@angular/material/card";
import {ShowCertificatesCardComponent} from "./show-certificates-card/show-certificates-card.component";
import {ToastService} from "../../../../services/toast-service";
import {Router} from "@angular/router";

@Component({
    selector: 'app-show-certificates',
    imports: [
        MatCard,
        MatCardContent,
        ShowCertificatesCardComponent
    ],
    standalone: true,
    templateUrl: './show-institution-certificates.component.html',
    styleUrl: './show-institution-certificates.component.css'
})
export class ShowInstitutionCertificatesComponent {
    certificates: Certificate[] = [];

    constructor(private router: Router, private readonly toastService: ToastService, private readonly blockchainService: BlockchainService) {
        this.blockchainService.getCertificates(true).then((certificates) => {
            this.certificates = certificates;
            if (this.certificates.length === 0) {
                this.toastService.warningDialog('No Certifications found');
                this.router.navigateByUrl('/home');
            }
        })
    }
}
