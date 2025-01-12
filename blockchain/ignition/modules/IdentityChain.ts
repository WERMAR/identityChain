import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const IdentityChainModule = buildModule("IdentityChainModule", (m) => {
	const IdentityChain = m.contract("IdentityChain");
	return { IdentityChain };
});

export default IdentityChainModule;
