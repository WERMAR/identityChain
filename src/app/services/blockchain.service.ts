import {effect, Injectable, signal} from "@angular/core";
import {MetaMaskService} from "./meta-mask.service";
import {Certificate, CertificateDto} from "../model/certificate.model";
import {BigNumberish, ethers, JsonRpcSigner} from "ethers";
import addresses from "../../../blockchain/ignition/deployments/chain-31337/deployed_addresses.json";
import contract
    from "../../../blockchain/ignition/deployments/chain-31337/artifacts/IdentityChainModule#IdentityChain.json";
import {IdentityChain} from "../../../blockchain/typechain-types";
import {ToastService} from "./toast-service";
import {CertificateState} from "../enum/certificate-state.enum";
import {Application, Job} from "../model/job.model";

/**
 * General service for all related interactions with the blockchain
 */
@Injectable({providedIn: 'root'})
export class BlockchainService {

    private _chain?: IdentityChain;
    private _signer?: JsonRpcSigner;

    alljobs = signal<Job[]>([]);
    companySpecificJobs = signal<Job[]>([]);

    constructor(private readonly metaMask: MetaMaskService,
                private readonly toastService: ToastService) {
        effect(() => {
            this._signer = this.metaMask.signer();
            if (!this._signer) {
                console.warn("Signer is not available. Please connect MetaMask.");
            }

            // Validate contract address
            const contractAddress = addresses["IdentityChainModule#IdentityChain"];
            if (!ethers.isAddress(contractAddress)) {
                throw new Error(`Invalid contract address: ${contractAddress}`);
            }

            this._chain = new ethers.Contract(
                contractAddress,
                contract.abi,
                this._signer
            ) as unknown as IdentityChain;

        });
    }


    async createCertificate(certificate: CertificateDto): Promise<boolean> {
        console.log(certificate);
        if (!this._chain) {
            return Promise.resolve(false);
        }
        try {
            const tx = await this._chain.createCertificate(certificate.receiver, certificate.title, certificate.documentUrl);
            console.info("Transaction send", tx);
            const r = await tx.wait();
            console.log(r);
            this.toastService.successDialog('Certificate successfully created');
            return true;
        } catch (err) {
            console.error(err);
            this.toastService.errorDialog('Certificate was not successfully created');
            return false;
        }
    }

    /**
     *
     * @param forIssuer - to receive certificates for the sending institution (issuedBy-Field)
     */
    async getCertificates(forIssuer: boolean): Promise<Certificate[]> {
        if (!this._chain) {
            console.log('CHAIN UNDEFINED');
            return Promise.resolve([]);
        }
        try {
            const certificates = await (forIssuer ? this._chain.getIssuedCertificates() : this._chain.getMyCertificates()) as IdentityChain.CertificateStruct[];
            const mappedCertificates: Certificate[] = [];
            certificates.forEach((certificate) => {
                mappedCertificates.push(this.mapCertificate(certificate));
            })
            return mappedCertificates;
        } catch (err) {
            console.error(err);
            this.toastService.errorDialog('Fetch Certificates was not successfully executed');
            return []
        }
    }


    acceptCertificate(certificateId: BigNumberish) {
        return this._chain?.acceptCertificate(certificateId).then(() => {
            return Promise.resolve(true);
        }).catch(() => {
            return Promise.resolve(false);
        })
    }

    rejectCertificate(certificateId: BigNumberish) {
        return this._chain?.denyCertificate(certificateId).then(() => {
            return Promise.resolve(true);
        }).catch(() => {
            return Promise.resolve(false);
        })
    }

    createJob(title: string, description: string) {
        return this._chain?.createJob(title, description).then(async (tx) => {
            console.log(tx);
            const receipt = await tx.wait();
            this.fetchAllJobs();
            return Promise.resolve(true);
        }).catch((error) => {
            console.log(error)
            return Promise.resolve(false)
        }) ?? Promise.resolve(false);
    }

    fetchAllJobs() {
        this._chain?.getAllJobs().then((response) => {
            this.alljobs.set(this.mapJobResponse(response));
        });
    }

    fetchJobsSpecificForCompany() {
        this._chain?.getMyJobs(true).then((response) => {
            this.companySpecificJobs.set(this.mapJobResponse(response));
        })
    }

    private mapJobResponse(response: any): Job[] {
        const jobArr: Job[] = [];
        response.forEach(async (jobDto: any) => {
            const mappedObj: Job = {
                id: jobDto.jobId,
                title: jobDto.title,
                description: jobDto.description,
                createdBy: jobDto.createdBy as string,
                applications: []
            };
            const applications = await this.fetchAllApplications(jobDto.applications);
            mappedObj.applications = applications;
            jobArr.push(mappedObj);
        });
        return jobArr;
    }

    /**
     * find all applications for a job and map certs from ids to cert object
     * @param applicationIds
     */
    async fetchAllApplications(applicationIds: bigint[]) {
        const applications: Application[] = []
        for (const applicationId of applicationIds) {
            const applicationDto = await this._chain?.getApplicationById(applicationId);
            if (applicationDto) {
                const certificates: Certificate[] = [];
                for (const certificateId of applicationDto.certificateIds) {
                    const certDto = await this._chain?.getCertificateById(certificateId);
                    if (certDto) {
                        certificates.push(this.mapCertificate(certDto));
                    }
                }
                applications.push({
                    sender: certificates[0]?.receiver,
                    certificates: certificates
                })
            }
        }
        return applications;
    }

    private _syncJobs = false;
    private _syncIntervalId: NodeJS.Timeout | null = null;

    // Syncs
    public syncAllJobs(toggleSync: boolean) {
        if (toggleSync) {
            this._syncJobs = !this._syncJobs;

            if (this._syncJobs) {
                console.log("Starting job sync...");
                if (this._syncIntervalId === null) {
                    this._syncIntervalId = setInterval(() => {
                        this.fetchAllJobs();
                        console.log("Job sync started.");
                    }, 10 * 1000);
                    console.log("Job sync started.");
                }
            } else {
                console.log("Stopping job sync...");
                if (this._syncIntervalId !== null) {
                    clearInterval(this._syncIntervalId);
                    this._syncIntervalId = null;
                    console.log("Job sync stopped.");
                }
            }
        }
    }

    public syncCompanySpecificJobs(toggleSync: boolean) {
        if (toggleSync) {
            this._syncJobs = !this._syncJobs;
            if (this._syncJobs) {
                console.log("Starting job sync...");
                if (this._syncIntervalId === null) {
                    this._syncIntervalId = setInterval(() => {
                        this.fetchJobsSpecificForCompany();
                        console.log("Job sync started.");
                    }, 10 * 1000);
                    console.log("Job sync started.");
                }
            } else {
                console.log("Stopping job sync...");
                if (this._syncIntervalId !== null) {
                    clearInterval(this._syncIntervalId);
                    this._syncIntervalId = null;
                    console.log("Job sync stopped.");
                }
            }
        }
    }

    private mapCertificate(certificateDto: any): Certificate {
        return {
            certificateId: certificateDto.certificateId,
            title: certificateDto.title,
            issuedBy: certificateDto.issuedBy as string,
            receiver: certificateDto.issuedAt.toString(),
            documentUrl: certificateDto.document,
            //@ts-ignore
            accepted: CertificateState[certificateDto.accepted]
        }
    }

    applyForJob(jobId: bigint, certificateIds: BigNumberish[]) {
        return this._chain?.applyToJob(jobId, certificateIds).then(async (tx) => {
            await tx.wait();
            return Promise.resolve(true);
        }).catch((error) => {
            console.log(error);
            return Promise.resolve(false);
        })
    }

    getMyJobs() {
        return this._chain?.getMyJobs(false).then((response) => {
            return this.mapJobResponse(response);
        }).catch((error) => {
            console.log(error);
            return Promise.resolve([]);
        });
    }
}