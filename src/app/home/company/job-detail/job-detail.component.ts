import {Component, input} from '@angular/core';
import {Application, Job} from "../../../model/job.model";
import {MatTableModule} from "@angular/material/table";
import {MatLabel} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatFabButton} from "@angular/material/button";
import {CertificateState} from "../../../enum/certificate-state.enum";
import {MatAccordion, MatExpansionModule, MatExpansionPanel} from "@angular/material/expansion";
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ApplicationsDialogComponent} from "../applications-dialog/applications-dialog.component";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
    selector: 'app-job-detail',
    imports: [
        MatTableModule,
        MatLabel,
        MatIcon,
        MatFabButton,
        MatExpansionModule,
        MatTooltip,
    ],
    standalone: true,
    templateUrl: './job-detail.component.html',
    styleUrl: './job-detail.component.css'
})
export class JobDetailComponent {
    currentJob = input<Job>();
    displayedColumns: string[] = ['applicant', 'docs'];

    constructor(private dialog: MatDialog) {
    }

    openDialog(element: Application) {
        const dialogConfig = new MatDialogConfig();
        dialogConfig.data = {
            sender: element.sender,
            certificates: element.certificates,
        }
        dialogConfig.minWidth = '1400px';
        dialogConfig.minHeight = '700px';

        this.dialog.open(ApplicationsDialogComponent, dialogConfig);
    }
}
