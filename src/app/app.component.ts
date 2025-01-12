import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {RegistrationMetamaskComponent} from "./auth/components/registration-metamask/registration-metamask.component";
import { HomeComponent } from './home/home.component';
import {AuthComponent} from "./auth/view/auth/auth.component";
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { ModuleWithProviders } from '@angular/core';

const routerModule: ModuleWithProviders<RouterModule> = RouterModule.forRoot(routes);

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RegistrationMetamaskComponent, AuthComponent, HomeComponent, RouterModule],
  templateUrl: './app.component.html',
  standalone: true,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'identityFE';

}
