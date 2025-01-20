import {Component, Inject} from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle
} from "@angular/material/dialog";
import {Job} from "../../../../../../model/job.model";
import {MatFabButton} from "@angular/material/button";
import {BlockchainService} from "../../../../../../services/blockchain.service";
import {ToastService} from "../../../../../../services/toast-service";
import {Certificate} from "../../../../../../model/certificate.model";
import {
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatTableModule
} from "@angular/material/table";
import {MatCheckboxModule} from "@angular/material/checkbox";
import {SelectionModel} from "@angular/cdk/collections";
import {CertificateState} from "../../../../../../enum/certificate-state.enum";

@Component({
    selector: 'app-apply-for-job-dialog',
    imports: [
        MatDialogTitle,
        MatDialogContent,
        MatDialogActions,
        MatFabButton,
        MatCell,
        MatCellDef,
        MatColumnDef,
        MatHeaderCell,
        MatHeaderRow,
        MatHeaderRowDef,
        MatRow,
        MatRowDef,
        MatTableModule,
        MatCheckboxModule
    ],
    standalone: true,
    templateUrl: './apply-for-job-dialog.component.html',
    styleUrl: './apply-for-job-dialog.component.css'
})
export class ApplyForJobDialogComponent {
    displayedColumns: string[] = ['select', 'title', 'sender'];
    selectedJob: Job;
    certificates: Certificate[] = [];
    selection = new SelectionModel<Certificate>(true, []);

    constructor(public dialogRef: MatDialogRef<ApplyForJobDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any,
                private readonly blockchainService: BlockchainService,
                private readonly toastService: ToastService) {
        this.selectedJob = data.selectedJob;
        this.blockchainService.getCertificates(false).then((certificates) => {
            this.certificates = certificates.filter(e => e.accepted === CertificateState.ACCEPTED);
        });
    }

    close() {
        this.dialogRef.close();
    }

    apply() {
        const selectedCertificateIds = this.selection.selected.map(e => e.certificateId);
        this.blockchainService.applyForJob(this.selectedJob.id, selectedCertificateIds)?.then((resolved) => {
            if (resolved) {
                this.toastService.successDialog("Application successful");
                this.dialogRef.close();
            } else {
                this.toastService.errorDialog("Application was not successful - try again");
            }
        });
    }
}
