import {Component, output} from '@angular/core';
import {MatFormField, MatFormFieldModule, MatLabel} from "@angular/material/form-field";
import {DomSanitizer, SafeResourceUrl} from "@angular/platform-browser";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {SafePipe} from "../../../../pipes/safe.pipe";
import {MatInputModule} from "@angular/material/input";
import {MatFabButton} from "@angular/material/button";
import {Certificate, CertificateDto} from "../../../../model/certificate.model";
import {BlockchainService} from "../../../../services/blockchain.service";
import {UserService} from "../../../../services/user.service";
import {Router} from "@angular/router";

@Component({
    selector: 'app-create-certificate',
    imports: [
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatLabel,
        SafePipe,
        MatFabButton
    ],
    standalone: true,
    templateUrl: './create-certificate.component.html',
    styleUrl: './create-certificate.component.css'
})
export class CreateCertificateComponent {

    form: FormGroup;

    constructor(private readonly blockchainService: BlockchainService,
                private readonly router: Router) {
        this.form = new FormGroup({
            title: new FormControl('', [Validators.required]),
            receiverAddress: new FormControl('', [Validators.required]),
            documentUrl: new FormControl('', [Validators.required]),
        })
    }


    onCreateCertificate() {
        const certificate: CertificateDto = {
            title: this.form.controls['title'].value,
            receiver: this.form.controls['receiverAddress'].value,
            documentUrl: this.form.controls['documentUrl'].value,
        }
        console.log(certificate);
        this.blockchainService.createCertificate(certificate).then((result) => {
            if (result) {
                this.router.navigateByUrl("/home");
            }
        });
    }
}
