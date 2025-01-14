import {Injectable, output, signal} from "@angular/core";
import {Address} from "../auth/model/address.interface";
import {UserService} from "./user.service";
import {ethers, JsonRpcSigner} from "ethers";

@Injectable({providedIn: 'root'})
export class MetaMaskService {

    constructor(private readonly userService: UserService) {
    }

    loginSuccessful = signal<boolean>(false)
    loggedInWalletAddress = signal<string | undefined>(undefined);

    signer = signal<JsonRpcSigner | undefined>(undefined);

    public connectMetaMaskWallet(): void {
        if (typeof (window as any).ethereum !== 'undefined') {
            // Anfrage zur Verbindung mit MetaMask
            (window as any).ethereum
                .request({method: 'eth_requestAccounts'})
                .then(async (accounts: string[]) => {
                    console.info(`Verbunden mit Adresse: ${accounts}`);
                    if (accounts.length === 1) {
                        console.info(`Verbunden mit Adresse: ${accounts[0]}`);
                        this.loginSuccessful.set(true);
                        this.userService.setCurrentWalletAddress({wallet: accounts[0]});

                        // create signer
                        // Create a provider
                        const provider = new ethers.BrowserProvider((window as any).ethereum);

                        // Get the signer (the active MetaMask account)
                        const signer = await provider.getSigner();
                        // Now you can use the signer
                        signer.getAddress().then((address: string) => {
                            console.log("Signer address:", address);
                            console.log("Signer ", signer);
                        });
                        this.signer.set(signer)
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
}