import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MatIcon} from "@angular/material/icon";
import {MatList, MatListItem} from "@angular/material/list";
import {MatTooltip} from "@angular/material/tooltip";
import {NgForOf} from "@angular/common";
import {Router, RouterLink, RouterLinkActive} from "@angular/router";

@Component({
    selector: 'app-side-nav-list',
    imports: [
        MatIcon,
        MatList,
        MatTooltip,
        NgForOf,
        RouterLink,
        MatListItem,
        RouterLinkActive
    ],
    standalone: true,
    templateUrl: './side-nav-list.component.html',
    styleUrl: './side-nav-list.component.css'
})
export class SideNavListComponent {
    @Input() isExpanded: boolean = false;
    @Output() toggleMenu = new EventEmitter();

    constructor(readonly router: Router) {
    }
}
