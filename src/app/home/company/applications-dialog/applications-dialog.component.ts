import {Component, Inject} from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle
} from "@angular/material/dialog";
import {Certificate} from "../../../model/certificate.model";
import {MatFabButton} from "@angular/material/button";
import {
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow, MatRowDef, MatTable, MatTableModule
} from "@angular/material/table";
import {MatIcon} from "@angular/material/icon";
import {SafePipe} from "../../../pipes/safe.pipe";
import {DatePipe, NgClass} from "@angular/common";

@Component({
    selector: 'app-applications-dialog',
    imports: [
        MatDialogActions,
        MatFabButton,
        MatDialogContent,
        MatDialogTitle,
        MatCell,
        MatCellDef,
        MatColumnDef,
        MatHeaderCell,
        MatHeaderRow,
        MatHeaderRowDef,
        MatRow,
        MatRowDef,
        MatTableModule,
        SafePipe,
        NgClass,
        DatePipe
    ],
    standalone: true,
    templateUrl: './applications-dialog.component.html',
    styleUrl: './applications-dialog.component.css'
})
export class ApplicationsDialogComponent {

    displayedColumns: string[] = ['title', 'sender', 'created'];
    certificates: Certificate[];
    sender: string;
    selectedDocument: Certificate | undefined;

    constructor(public dialogRef: MatDialogRef<ApplicationsDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
        this.certificates = data.certificates;
        this.sender = data.sender
    }

    onSelectDocument(document: Certificate) {
        this.selectedDocument = document;
    }

    close() {
        this.dialogRef.close();
    }
}
