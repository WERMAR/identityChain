import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {RegistrationMetamaskComponent} from "./auth/components/registration-metamask/registration-metamask.component";
import {AuthComponent} from "./auth/view/auth/auth.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RegistrationMetamaskComponent, AuthComponent],
  templateUrl: './app.component.html',
  standalone: true,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'identityFE';

}
