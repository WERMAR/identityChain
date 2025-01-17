import {effect, Injectable} from "@angular/core";
import {MetaMaskService} from "./meta-mask.service";
import {Certificate, CertificateDto} from "../model/certificate.model";
import {BigNumberish, ethers, JsonRpcSigner} from "ethers";
import addresses from "../../../blockchain/ignition/deployments/chain-31337/deployed_addresses.json";
import contract
    from "../../../blockchain/ignition/deployments/chain-31337/artifacts/IdentityChainModule#IdentityChain.json";
import {IdentityChain} from "../../../blockchain/typechain-types";
import {ToastService} from "./toast-service";
import {CertificateState} from "../enum/certificate-state.enum";

/**
 * General service for all related interactions with the blockchain
 */
@Injectable({providedIn: 'root'})
export class BlockchainService {

    private _chain?: IdentityChain;
    private _signer?: JsonRpcSigner;

    constructor(private readonly metaMask: MetaMaskService,
                private readonly toastService: ToastService) {
        effect(() => {
            console.log(this.metaMask.signer());
            this._signer = this.metaMask.signer();
            if (this._signer) {
                this._chain = new ethers.Contract(
                    addresses["IdentityChainModule#IdentityChain"],
                    contract.abi,
                    this._signer
                ) as unknown as IdentityChain;
            } else {
                console.log("SIGNER NOT SET");
            }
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

    async getCertificates(): Promise<Certificate[]> {
        if (!this._chain) {
            console.log('CHAIN UNDEFINED');
            return Promise.resolve([]);
        }
        try {
            const certificates = await this._chain.getMyCertificates() as IdentityChain.CertificateStruct[];
            console.log(certificates);
            const mappedCertificates: Certificate[] = [];
            certificates.forEach((certificate) => {
                mappedCertificates.push({
                    certificateId: certificate.certificateId,
                    title: certificate.title,
                    issuedBy: certificate.issuedBy as string,
                    receiver: certificate.issuedAt as string,
                    sharedWith: certificate.sharedWith as string[],
                    documentUrl: certificate.document,
                    //@ts-ignore
                    accepted: CertificateState[certificate.accepted]
                } as Certificate);
            })
            console.log(mappedCertificates);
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
}