import { ethers } from "hardhat";
import IdentityChainHandler from "./handler";

async function create() {
	const [thws, alejandro, marcel, caro, microsoft] =
		await ethers.getSigners();

	let handler = new IdentityChainHandler(thws);
	await handler.applyToJob(1, [3, 4]);
}

create();
