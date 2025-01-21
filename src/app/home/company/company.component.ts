import {Component, effect, OnDestroy, OnInit} from '@angular/core';
import {MatCard, MatCardContent} from "@angular/material/card";
import {MatFabButton} from "@angular/material/button";
import {MatIconModule} from "@angular/material/icon";
import {MatList, MatListItem} from "@angular/material/list";
import {Job} from "../../model/job.model";
import {NgClass, NgIf} from "@angular/common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {BlockchainService} from "../../services/blockchain.service";
import {JobDetailComponent} from "./job-detail/job-detail.component";

@Component({
    selector: 'app-company',
    imports: [
        MatCard,
        MatCardContent,
        MatFabButton,
        MatIconModule,
        MatList,
        MatListItem,
        NgClass,
        FormsModule,
        MatFormField,
        MatInput,
        MatLabel,
        ReactiveFormsModule,
        MatError,
        NgIf,
        JobDetailComponent
    ],
    standalone: true,
    templateUrl: './company.component.html',
    styleUrl: './company.component.css'
})
export class CompanyComponent implements OnInit, OnDestroy {

    jobs: Job[] = [];
    selectedJob: Job | undefined = undefined;
    createJob = false;
    titleOfJob: string = '';
    descriptionOfJob: string = '';

    constructor(private readonly blockchainService: BlockchainService) {
        effect(() => {
            this.jobs = this.blockchainService.companySpecificJobs();
        });
    }

    ngOnInit() {
        this.blockchainService.fetchJobsSpecificForCompany();
        this.blockchainService.syncCompanySpecificJobs(true);
    }

    onToggleJobCreation() {
        this.createJob = !this.createJob;
    }

    onCreateJob() {
        if (this.titleOfJob !== '' && this.descriptionOfJob !== '') {
            this.blockchainService.createJob(this.titleOfJob, this.descriptionOfJob).then((result) => {
                if (result) {
                    this.createJob = false;
                    this.titleOfJob = '';
                    this.descriptionOfJob = '';
                }
            });
        }
    }

    ngOnDestroy() {
        this.blockchainService.syncCompanySpecificJobs(true);
    }

    onSelectJob(job: Job) {
        this.selectedJob = job;
    }
}
