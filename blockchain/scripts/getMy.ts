import { ethers } from "hardhat";
import IdentityChainHandler from "./handler";

async function getMy() {
	const [thws, alejandro, marcel, caro, microsoft] =
		await ethers.getSigners();

	let handler = new IdentityChainHandler(alejandro);
	let res = await handler.getMyCertificates();
	console.log(res);
}

getMy();
