import {Component, input} from '@angular/core';
import {MatFormField, MatFormFieldModule, MatLabel} from "@angular/material/form-field";
import {Certificate} from "../../../../../model/certificate.model";
import {FormsModule} from "@angular/forms";
import {MatInputModule} from "@angular/material/input";
import {CertificateState} from "../../../../../enum/certificate-state.enum";
import {MatChip} from "@angular/material/chips";

@Component({
    selector: 'app-show-certificates-card',
    imports: [MatLabel, MatFormFieldModule, MatInputModule, FormsModule, MatChip],
    standalone: true,
    templateUrl: './show-certificates-card.component.html',
    styleUrl: './show-certificates-card.component.css'
})
export class ShowCertificatesCardComponent {
    certificate = input<Certificate>();
    protected readonly CertificateState = CertificateState;
}
