import {Injectable} from "@angular/core";
import {ToastrService} from "ngx-toastr";

@Injectable({providedIn: 'root'})
export class ToastService {

    constructor(private readonly toastService: ToastrService) {
    }

    successDialog(message: string): void {
        this.toastService.success(message);
    }

    warningDialog(message: string): void {
        this.toastService.warning(message);
    }

    errorDialog(message: string): void {
        this.toastService.error(message);
    }
}