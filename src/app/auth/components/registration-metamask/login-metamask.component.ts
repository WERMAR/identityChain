import {Component, effect} from '@angular/core';
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';
import {MetaMaskService} from "../../../services/meta-mask.service";
import {UserService} from "../../../services/user.service";

@Component({
    selector: 'app-registration-metamask',
    imports: [CommonModule],
    standalone: true,
    templateUrl: './login-metamask.component.html',
    styleUrl: './login-metamask.component.css'
})
export class LoginMetamaskComponent {
    connectedAccount: string | null = null;

    constructor(private router: Router,
                private metaMaskService: MetaMaskService,
                private userService: UserService) {
        effect(() => {
            if (metaMaskService.loginSuccessful() && this.userService.currentWalletAddress()) {
                this.router.navigateByUrl('/home').then(() => {
                    console.log('Navigation erfolgreich!');
                });
            }
        })
    }

    connectMetaMask(): void {
        this.metaMaskService.connectMetaMaskWallet();
    }
}
