import {effect, Injectable, signal} from "@angular/core";
import {Address} from "../auth/model/address.interface";
import {MetaMaskService} from "./meta-mask.service";

@Injectable({providedIn: 'root'})
export class UserService {

    currentWalletAddress = signal<Address | undefined>(undefined);

    resetCurrentWalletAddress(): void {
        this.currentWalletAddress.set(undefined);
    }

    setCurrentWalletAddress(walletAddress: Address) {
        this.currentWalletAddress.set(walletAddress);
    }
}