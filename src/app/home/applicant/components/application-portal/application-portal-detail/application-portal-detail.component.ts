import {Component, effect, input, OnChanges, SimpleChanges} from '@angular/core';
import {Job} from "../../../../../model/job.model";
import {MatLabel} from "@angular/material/form-field";
import {MatFabButton} from "@angular/material/button";
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ApplyForJobDialogComponent} from "./apply-for-job-dialog/apply-for-job-dialog.component";
import {BlockchainService} from "../../../../../services/blockchain.service";
import {UserService} from "../../../../../services/user.service";

@Component({
    selector: 'app-application-portal-detail',
    imports: [
        MatLabel,
        MatFabButton
    ],
    standalone: true,
    templateUrl: './application-portal-detail.component.html',
    styleUrl: './application-portal-detail.component.css'
})
export class ApplicationPortalDetailComponent {
    selectedJob = input.required<Job>();
    disableApplyToJob = false;


    constructor(private dialog: MatDialog,
                private userService: UserService) {

        effect(() => {
            const addr = this.userService.currentWalletAddress();
            if (addr) {
                console.log(this.selectedJob().applications);
                console.log(addr.wallet)
                const filteredList = this.selectedJob().applications.filter(e =>
                    e.sender.toLowerCase() === addr.wallet.toLowerCase()
                )
                console.log(filteredList);
                this.disableApplyToJob = filteredList.length > 0;
            }
        });
    }

    openDialog(selectedJob: Job) {
        const dialogConfig = new MatDialogConfig();
        dialogConfig.data = {
            selectedJob: selectedJob
        }
        dialogConfig.minWidth = '1200px';
        dialogConfig.maxWidth = '800px';
        this.dialog.open(ApplyForJobDialogComponent, dialogConfig);
    }
}
