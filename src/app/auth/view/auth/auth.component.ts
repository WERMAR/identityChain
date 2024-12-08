import { Component } from '@angular/core';
import {MatTabsModule} from "@angular/material/tabs";
import {RegistrationComponent} from "../../components/registration/registration.component";
import {LoginComponent} from "../../components/login/login.component";

@Component({
  selector: 'app-auth',
  imports: [MatTabsModule, RegistrationComponent, LoginComponent],
  standalone: true,
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

}
