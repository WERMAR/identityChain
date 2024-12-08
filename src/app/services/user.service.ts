import {Injectable} from "@angular/core";
import {User} from "../auth/model/user.interface";

@Injectable({providedIn: 'root'})
export class UserService {
    private currentUser: User | undefined;

    public setCurrentUser(user: User) {
        this.currentUser = user;
    }
}