import {Component, input, Input} from '@angular/core';
import {Application, Job} from "../../../../../model/job.model";
import {MatLabel} from "@angular/material/form-field";
import {MatFabButton} from "@angular/material/button";
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ApplyForJobDialogComponent} from "./apply-for-job-dialog/apply-for-job-dialog.component";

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
    selectedJob = input<Job>();
    AcurrentJob: Job = {
        id: BigInt(1),
        createdBy: '7437734743747aFKB',
        title: 'Softwareentwickler',
        description: 'Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs.Das ist die Beschreibung des Jobs',
        applications: []
    }

    constructor(private dialog: MatDialog) {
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
