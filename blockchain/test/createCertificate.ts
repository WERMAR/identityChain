import { ethers } from "hardhat";
import { expect } from "chai";
import hre from "hardhat";

describe("Certificate", () => {
	it("Ping should return Pong", async () => {
		const identityChain = await ethers.deployContract("IdentityChain");

		let res = await identityChain.ping();
		expect(res == "Pong");
	});

	it("Should create a certificate", async () => {
		const identityChain = await ethers.deployContract("IdentityChain");
		const [issuer, recipient] = await ethers.getSigners();

		await identityChain
			.connect(issuer)
			.createCertificate(recipient, "Bachelor", "");
		await identityChain.connect(recipient).getMyCertificates();
	});
});
