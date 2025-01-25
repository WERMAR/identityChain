import {Certificate} from "./certificate.model";

export interface Application {
    sender: string;
    certificates: Certificate[];
}

export interface Job {
    id: bigint;
    title: string;
    description: string;
    createdBy: string;
    applications: Application[]
}