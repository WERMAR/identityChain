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
import {MatChip} from "@angular/material/chips";
import {MatLabel} from "@angular/material/form-field";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatExpansionModule} from "@angular/material/expansion";

@Component({
    selector: 'app-show-personal-certificates',
    imports: [MatCardModule, MatList, MatListItem, ShowPersonalCertificatesDetailComponent, MatSelectionList, NgClass, MatFabButton, MatChip, MatLabel, MatCheckbox, MatExpansionModule],
    standalone: true,
    templateUrl: './show-personal-certificates.component.html',
    styleUrl: './show-personal-certificates.component.css'
})
export class ShowPersonalCertificatesComponent {
    private certificates: Certificate[] = [];

    pendingChecked = true;
    acceptedChecked = true;
    rejectedChecked = true;
    filteredCertificates: Certificate[] = [];

    selectedCertificate: Certificate | undefined = undefined;

    constructor(private router: Router, private readonly toastService: ToastService, private readonly blockchainService: BlockchainService) {
        this.blockchainService.getCertificates(false).then((certificates) => {
            this.certificates = certificates;
            if (this.certificates.length === 0) {
                this.toastService.warningDialog('No Certifications found');
                this.router.navigateByUrl('/home/applicant');
            }
            this.filteredCertificates = this.filterCertificates();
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
        this.filteredCertificates = this.filterCertificates();
    }

    onChangeAll($event: any) {
        this.rejectedChecked = $event.checked;
        this.acceptedChecked = $event.checked;
        this.pendingChecked = $event.checked;
        this.filteredCertificates = this.filterCertificates();
    }

    onChangePending($event: any) {
        this.pendingChecked = $event.checked;
        this.filteredCertificates = this.filterCertificates();
    }

    onChangeRejected($event: any) {
        this.rejectedChecked = $event.checked;
        this.filteredCertificates = this.filterCertificates();
    }

    onChangeAccepted($event: any) {
        this.acceptedChecked = $event.checked;
        this.filteredCertificates = this.filterCertificates();
    }

    private filterCertificates() {
        return this.certificates
            .filter(certificate => certificate.accepted === CertificateState.PENDING ? this.pendingChecked : true)
            .filter(certificate => certificate.accepted === CertificateState.ACCEPTED ? this.acceptedChecked : true)
            .filter(certificate => certificate.accepted === CertificateState.DENIED ? this.rejectedChecked : true);
    }
}


const CertificateActions = {
    ACCEPTED: 'ACCEPTED',
    REJECTED: 'REJECTED'
}
