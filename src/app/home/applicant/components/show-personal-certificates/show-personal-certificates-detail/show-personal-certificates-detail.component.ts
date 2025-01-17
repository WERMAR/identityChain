import {Component, effect, input} from '@angular/core';
import {Certificate} from "../../../../../model/certificate.model";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {SafePipe} from "../../../../../pipes/safe.pipe";
import {CertificateState} from "../../../../../enum/certificate-state.enum";
import {MatChip} from "@angular/material/chips";

@Component({
    selector: 'app-show-personal-certificates-detail',
    imports: [
        MatFormField,
        MatLabel,
        ReactiveFormsModule,
        MatInput,
        SafePipe,
        MatChip
    ],
    standalone: true,
    templateUrl: './show-personal-certificates-detail.component.html',
    styleUrl: './show-personal-certificates-detail.component.css'
})
export class ShowPersonalCertificatesDetailComponent {

    selectedCertificate = input<Certificate>();

    form: FormGroup;

    constructor() {
        effect(() => {
            if (this.selectedCertificate()) {
                this.form.controls['title'].patchValue(this.selectedCertificate()?.title);
                this.form.controls['sender'].patchValue(this.selectedCertificate()?.issuedBy);
                this.form.controls['documentUrl'].patchValue(this.selectedCertificate()?.documentUrl);
            }
        });
        this.form = new FormGroup({
            title: new FormControl({value: this.selectedCertificate()?.title, disabled: true}),
            sender: new FormControl({
                value: this.selectedCertificate()?.issuedBy,
                disabled: true
            }),
            documentUrl: new FormControl({
                value: this.selectedCertificate()?.documentUrl,
                disabled: true
            }),
        });

    }

    protected readonly CertificateState = CertificateState;
}
