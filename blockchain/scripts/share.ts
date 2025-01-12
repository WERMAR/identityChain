import contract from "../ignition/deployments/chain-31337/artifacts/IdentityChainModule#IdentityChain.json";
import { ethers } from "hardhat";
import addresses from "../ignition/deployments/chain-31337/deployed_addresses.json";
import type { BaseContract, Signer } from "ethers";
import { IdentityChain } from "../typechain-types/IdentityChain";

async function main() {
	const [thws, alejandro, marcel, caro, microsoft] =
		await ethers.getSigners();
	let chain = new ethers.Contract(
		addresses["IdentityChainModule#IdentityChain"],
		contract.abi,
		alejandro
	) as BaseContract as IdentityChain;

	console.log(await chain.getMyCertificates());
	await chain.shareCertificate(1, microsoft);
	console.log(await chain.getMyCertificates());
}

main();
