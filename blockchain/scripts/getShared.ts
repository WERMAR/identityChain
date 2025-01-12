import IdentityChainHandler from "./handler";
import contract from "../ignition/deployments/chain-31337/artifacts/IdentityChainModule#IdentityChain.json";
import { ethers } from "hardhat";
import addresses from "../ignition/deployments/chain-31337/deployed_addresses.json";
import type { BaseContract, Signer } from "ethers";
import { IdentityChain } from "../typechain-types/IdentityChain";

async function getShared() {
	const [thws, alejandro, marcel, caro, microsoft] =
		await ethers.getSigners();

	let chain = new ethers.Contract(
		addresses["IdentityChainModule#IdentityChain"],
		contract.abi,
		microsoft
	) as BaseContract as IdentityChain;

	let res = await chain.getSharedCertificates(alejandro);
	console.log(res);
}

getShared();
