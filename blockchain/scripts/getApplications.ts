import { ethers } from "hardhat";
import IdentityChainHandler from "./handler";

async function create() {
	const [thws, alejandro, marcel, caro, microsoft] =
		await ethers.getSigners();

	let handler = new IdentityChainHandler(thws);
	let application = await handler.getApplication(1);
	console.log(application);
}

create();
