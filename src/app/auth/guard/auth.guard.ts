import {effect, Injectable} from "@angular/core";
import {
    ActivatedRouteSnapshot,
    CanActivate,
    GuardResult,
    MaybeAsync,
    Router,
    RouterStateSnapshot
} from "@angular/router";
import {UserService} from "../../services/user.service";
import {Address} from "../model/address.interface";
import {toObservable} from "@angular/core/rxjs-interop";
import {map, Observable} from "rxjs";

@Injectable({providedIn: 'root'})
export class AuthGuard implements CanActivate {

    private currentUserAddress$: Observable<Address | undefined>;

    constructor(private router: Router, private userService: UserService) {
        this.currentUserAddress$ = toObservable(this.userService.currentWalletAddress);
    }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
        return this.currentUserAddress$.pipe(
            map(wallet => {
                if (!wallet) {
                    this.router.navigateByUrl('/login');
                }
                return true;
            })
        )
    }
}