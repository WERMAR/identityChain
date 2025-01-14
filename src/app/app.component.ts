import { Component } from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {LoginMetamaskComponent} from "./auth/components/registration-metamask/login-metamask.component";
import { HomeComponent } from './home/home.component';
import {AuthComponent} from "./auth/view/auth/auth.component";
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { ModuleWithProviders } from '@angular/core';
import {MatFabButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {UserService} from "./services/user.service";

const routerModule: ModuleWithProviders<RouterModule> = RouterModule.forRoot(routes);

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginMetamaskComponent, AuthComponent, HomeComponent, RouterModule, MatFabButton, MatIcon],
  templateUrl: './app.component.html',
  standalone: true,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'identityFE';

}
