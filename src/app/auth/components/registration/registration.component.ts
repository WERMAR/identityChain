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

    constructor(private readonly userService: UserService) {
        this.registrationForm = new FormGroup({
            firstname: new FormControl(null, [Validators.required]),
            lastname: new FormControl(null, [Validators.required]),
            username: new FormControl(null, [Validators.required, Validators.min(6)]),
            mail: new FormControl(null, [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")]),
            password: new FormControl(null, [Validators.required, Validators.min(8)]),
        })
    }

    onRegisterUser() {
        this.currentUser = {
            firstname: this.registrationForm.controls['firstname'].value,
            lastname: this.registrationForm.controls['lastname'].value,
            password: this.registrationForm.controls['password'].value,
            username: this.registrationForm.controls['username'].value,
            email: this.registrationForm.controls['mail'].value,
        }

        this.userService.setCurrentUser(this.currentUser);
    }

}
