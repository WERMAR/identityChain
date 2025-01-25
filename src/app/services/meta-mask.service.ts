import {effect, Injectable, signal} from "@angular/core";
import {UserService} from "./user.service";
import {ethers, JsonRpcSigner} from "ethers";
import {Router} from "@angular/router";

@Injectable({providedIn: 'root'})
export class MetaMaskService {

    constructor(private readonly userService: UserService, private router: Router) {
        effect(() => {
            if (this.loginSuccessful()) {
                if (typeof (window as any).ethereum) {
                    (window as any).ethereum.on('accountsChanged', async (accounts: any) => {
                        if (accounts.length === 0) {
                            console.log('User logged out of MetaMask');
                            this.signer.set(undefined);
                            this.userService.resetCurrentWalletAddress();
                            this.router.navigateByUrl('/login').then();
                        } else {
                            console.log('User switched account:', accounts[0]);
                            await this.createSigner(accounts[0]);
                            this.userService.setCurrentWalletAddress({wallet: accounts[0]});
                        }
                    });
                }
            }
        });
    }

    loginSuccessful = signal<boolean>(false)

    signer = signal<JsonRpcSigner | undefined>(undefined);

    public connectMetaMaskWallet(): void {
        if (typeof (window as any).ethereum !== 'undefined') {
            // Anfrage zur Verbindung mit MetaMask
            (window as any).ethereum
                .request({method: 'eth_requestAccounts'})
                .then(async (accounts: string[]) => {
                    if (accounts.length === 1) {
                        this.loginSuccessful.set(true);
                        this.userService.setCurrentWalletAddress({wallet: accounts[0]});
                        await this.createSigner(accounts[0]);
                    }
                })
                .catch((error: any) => {
                    console.error('Fehler beim Verbinden mit MetaMask:', error);
                    this.loginSuccessful.set(false);
                });
        } else {
            console.error('Bitte installieren Sie MetaMask.');
        }
    }

    private async createSigner(string: string) {
        // create signer
        // Create a provider
        const provider = new ethers.BrowserProvider((window as any).ethereum);

        // Get the signer (the active MetaMask account)
        const signer = await provider.getSigner();
        // Now you can use the signer
        signer.getAddress().then((address: string) => {
            console.info("Signer address:", address);
        });
        this.signer.set(signer)
    }
}