import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {RegistrationComponent} from "./auth/components/registration/registration.component";
import {AuthComponent} from "./auth/view/auth/auth.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RegistrationComponent, AuthComponent],
  templateUrl: './app.component.html',
  standalone: true,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'identityFE';

}
