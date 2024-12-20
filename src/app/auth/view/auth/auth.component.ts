import { Component } from '@angular/core';
import {MatTabsModule} from "@angular/material/tabs";
import {RegistrationMetamaskComponent} from "../../components/registration-metamask/registration-metamask.component";

@Component({
  selector: 'app-auth',
  imports: [MatTabsModule, RegistrationMetamaskComponent],
  standalone: true,
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

}
