import type {AddressLike, BigNumberish} from "ethers";
import {CertificateState} from "../enum/certificate-state.enum";

export interface Certificate {
    certificateId: BigNumberish;
    receiver: string;
    issuer: string;
    created: Date;
    title: string;
    documentUrl: string;
    accepted: CertificateState;
}

export interface CertificateDto {
    title: string;
    documentUrl: string;
    receiver: string;
}