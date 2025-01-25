import {Component} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {LoginMetamaskComponent} from "./auth/components/registration-metamask/login-metamask.component";
import {AuthComponent} from "./auth/view/auth/auth.component";
import {RouterModule} from '@angular/router';
import {routes} from './app.routes';
import {ModuleWithProviders} from '@angular/core';
import {MatFabButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {UserService} from "./services/user.service";
import {MatSidenav, MatSidenavContainer, MatSidenavContent} from "@angular/material/sidenav";
import {MatTooltip} from "@angular/material/tooltip";
import {SideNavListComponent} from "./home/components/side-nav-list/side-nav-list.component";
import {BlockchainService} from "./services/blockchain.service";

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, LoginMetamaskComponent, AuthComponent, RouterModule, MatFabButton, MatIcon, MatSidenav, MatSidenavContainer, MatSidenavContent, MatTooltip, SideNavListComponent],
    templateUrl: './app.component.html',
    standalone: true,
    styleUrl: './app.component.css'
})
export class AppComponent {
    constructor(private readonly blockchainService: BlockchainService, private readonly userService: UserService, readonly router: Router) {
    }

    onLogout() {
        this.userService.resetCurrentWalletAddress();
        this.router.navigateByUrl('/login');
    }
}
