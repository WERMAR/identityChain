import {Component} from '@angular/core';
import {MatCardModule} from "@angular/material/card";
import {Certificate} from "../../../../model/certificate.model";
import {Router} from "@angular/router";
import {ToastService} from "../../../../services/toast-service";
import {BlockchainService} from "../../../../services/blockchain.service";
import {MatList, MatListItem, MatSelectionList} from "@angular/material/list";
import {
    ShowPersonalCertificatesDetailComponent
} from "./show-personal-certificates-detail/show-personal-certificates-detail.component";
import {NgClass} from "@angular/common";
import {MatFabButton} from "@angular/material/button";
import {CertificateState} from "../../../../enum/certificate-state.enum";

@Component({
    selector: 'app-show-personal-certificates',
    imports: [MatCardModule, MatList, MatListItem, ShowPersonalCertificatesDetailComponent, MatSelectionList, NgClass, MatFabButton],
    standalone: true,
    templateUrl: './show-personal-certificates.component.html',
    styleUrl: './show-personal-certificates.component.css'
})
export class ShowPersonalCertificatesComponent {
    certificates: Certificate[] = [];

    selectedCertificate: Certificate | undefined = undefined;

    constructor(private router: Router, private readonly toastService: ToastService, private readonly blockchainService: BlockchainService) {
        this.blockchainService.getCertificates().then((certificates) => {
            this.certificates = certificates;
            if (this.certificates.length === 0) {
                this.toastService.warningDialog('No Certifications found');
                this.router.navigateByUrl('/home');
            }
        })
    }

    onSelect(certificate: Certificate) {
        this.selectedCertificate = certificate;
    }

    protected readonly CertificateState = CertificateState;

    onRejectCertificate() {
        this.blockchainService.rejectCertificate(this.selectedCertificate!.certificateId)?.then((processResult) => {
            this.updateState(processResult, CertificateActions.REJECTED);
        });
    }

    onAcceptCertificate() {
        this.blockchainService.acceptCertificate(this.selectedCertificate!.certificateId)?.then((processResult) => {
            this.updateState(processResult, CertificateActions.ACCEPTED);
        });
    }

    private updateState(result: boolean, action: string) {
        switch (action) {
            case CertificateActions.ACCEPTED: {
                if (result) {
                    this.toastService.successDialog("Certificate is accepted");
                    this.selectedCertificate!.accepted = CertificateState.ACCEPTED;
                } else {
                    this.toastService.errorDialog("Error while processing request");
                }
                break;
            }
            case CertificateActions.REJECTED: {
                if (result) {
                    this.toastService.successDialog("Certificate is rejected");
                    this.selectedCertificate!.accepted = CertificateState.REJECTED;
                } else {
                    this.toastService.errorDialog("Error while processing request");
                }
                break;
            }
            default:
                throw Error("NO STEP IMPLEMENTATION");
        }
    }
}


const CertificateActions = {
    ACCEPTED: 'ACCEPTED',
    REJECTED: 'REJECTED'
}
