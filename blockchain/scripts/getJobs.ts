import { ethers } from "hardhat";
import IdentityChainHandler from "./handler";

async function main() {
	const [thws, alejandro, marcel, caro, microsoft] =
		await ethers.getSigners();

	let handler = new IdentityChainHandler(microsoft);
	let jobs = await handler.getAllJobs();
	console.log(jobs);
}

main();
