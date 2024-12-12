import {Component} from '@angular/core';
import {MatButton, MatButtonModule} from "@angular/material/button";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {NgOptimizedImage} from "@angular/common";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {User} from "../../model/user.interface";
import {UserService} from "../../../services/user.service";

@Component({
    selector: 'app-registration',
    imports: [MatButtonModule, MatFormField, MatInput, MatLabel, NgOptimizedImage, ReactiveFormsModule],
    standalone: true,
    templateUrl: './registration.component.html',
    styleUrl: './registration.component.css'
})
export class RegistrationComponent {

    registrationForm: FormGroup;
    currentUser: User | undefined;

    password: string = '';
    confirmPassword: string = '';
    errorMessage: string = '';

    constructor(private readonly userService: UserService) {
        this.registrationForm = new FormGroup({
            password: new FormControl(null, [Validators.required, Validators.min(8)]),
            confirmpassword: new FormControl(null, [Validators.required, Validators.min(8)])
        })
    }

    onRegisterUser() {
        if (this.password !== this.confirmPassword) {
            this.errorMessage = 'Die Passwörter stimmen nicht überein!';
          } else {
            this.errorMessage = '';
            alert('Passwörter stimmen überein!');
            // Hier können Sie die Logik für die Registrierung oder das Absenden des Formulars hinzufügen.
          
            this.currentUser = {
                wallet: this.registrationForm.controls['wallet'].value,
                password: this.registrationForm.controls['password'].value,
                confirmpassword: this.registrationForm.controls['confirmpassword'].value,
            }       
        this.userService.setCurrentUser(this.currentUser);
        }
    }

}
