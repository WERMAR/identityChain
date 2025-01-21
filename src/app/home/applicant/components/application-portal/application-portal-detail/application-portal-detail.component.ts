import {Component, input, Input, OnChanges, SimpleChanges} from '@angular/core';
import {Application, Job} from "../../../../../model/job.model";
import {MatLabel} from "@angular/material/form-field";
import {MatFabButton} from "@angular/material/button";
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ApplyForJobDialogComponent} from "./apply-for-job-dialog/apply-for-job-dialog.component";
import {BlockchainService} from "../../../../../services/blockchain.service";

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
export class ApplicationPortalDetailComponent implements OnChanges {
    selectedJob = input.required<Job>();

    constructor(private dialog: MatDialog,
                private readonly blockchainService: BlockchainService) {
    }

    ngOnChanges(changes: SimpleChanges) {
        console.log(changes);
        const {currentValue, previousValue} = changes?.['selectedJob'] as {
            currentValue: Job | undefined
            previousValue: Job | undefined
        };

        if (previousValue === undefined || previousValue?.id !== currentValue?.id) {
            this.blockchainService.getMyJobs()?.then(jobs => {
                console.log(jobs);
            })
        }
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
