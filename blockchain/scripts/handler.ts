import contract from "../ignition/deployments/chain-31337/artifacts/IdentityChainModule#IdentityChain.json";
import { ethers } from "hardhat";
import addresses from "../ignition/deployments/chain-31337/deployed_addresses.json";
import type { BaseContract, Signer } from "ethers";
import { IdentityChain } from "../typechain-types/IdentityChain";

export default class IdentityChainHandler {
	private _chain: IdentityChain;

	constructor(address: Signer) {
		this._chain = new ethers.Contract(
			addresses["IdentityChainModule#IdentityChain"],
			contract.abi,
			address
		) as BaseContract as IdentityChain;
	}

	async ping() {
		return await this._chain.ping();
	}

	async createCertificate(receiver: Signer, title: string, document: string) {
		await this._chain.createCertificate(receiver, title, document);
	}

	async getMyCertificates() {
		return (await this._chain.getMyCertificates()) as IdentityChain.CertificateStruct[];
	}

	async createJob(title: string) {
		await this._chain.createJob(title);
	}

	async getAllJobs() {
		return (await this._chain.getAllJobs()) as IdentityChain.JobStruct[];
	}

	async applyToJob(jobId: number, certificateIds: number[]) {
		await this._chain.applyToJob(jobId, certificateIds);
	}
	async getApplication(applicationId: number) {
		return (await this._chain.getApplicationById(
			applicationId
		)) as IdentityChain.ApplicationStruct;
	}
}
