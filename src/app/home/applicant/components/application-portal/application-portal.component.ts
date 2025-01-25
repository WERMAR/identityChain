import {Component, effect, OnDestroy, OnInit} from '@angular/core';
import {Job} from "../../../../model/job.model";
import {MatList, MatListItem, MatListModule} from "@angular/material/list";
import {NgClass} from "@angular/common";
import {MatCard, MatCardContent, MatCardModule} from "@angular/material/card";
import {BlockchainService} from "../../../../services/blockchain.service";
import {ApplicationPortalDetailComponent} from "./application-portal-detail/application-portal-detail.component";

@Component({
    selector: 'app-application-portal',
    imports: [
        MatListModule,
        NgClass,
        MatCardModule,
        ApplicationPortalDetailComponent,
    ],
    standalone: true,
    templateUrl: './application-portal.component.html',
    styleUrl: './application-portal.component.css'
})
export class ApplicationPortalComponent implements OnInit, OnDestroy {
    jobs: Job[] = [];
    selectedJob: Job | undefined = undefined;

    constructor(private readonly blockchainService: BlockchainService) {
        effect(() => {
            this.jobs = this.blockchainService.alljobs();
        });
    }

    ngOnInit() {
        this.blockchainService.fetchAllJobs();
        this.blockchainService.syncAllJobs(true);
    }

    onSelectJob(job: Job) {
        this.selectedJob = job;
    }

    ngOnDestroy() {
        this.blockchainService.syncAllJobs(true);
    }
}
