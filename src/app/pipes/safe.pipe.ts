import {Pipe, PipeTransform} from "@angular/core";
import {DomSanitizer} from "@angular/platform-browser";

@Pipe({standalone: true, name: 'safe'})
export class SafePipe implements PipeTransform {
    constructor(private domSanitizer: DomSanitizer) {
    }

    transform(url: any) {
        return this.domSanitizer.bypassSecurityTrustResourceUrl(url);
    }
}