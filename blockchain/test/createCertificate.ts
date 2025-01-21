import { ethers } from "hardhat";
import { expect } from "chai";

describe("IdentityChain", () => {
    it("Ping should return Pong", async () => {
        const identityChain = await ethers.deployContract("IdentityChain");

        let res = await identityChain.ping();
        expect(res).to.equal("Pong");
    });

    it("Should create a certificate", async () => {
        const identityChain = await ethers.deployContract("IdentityChain");
        const [issuer, recipient] = await ethers.getSigners();

        await identityChain
            .connect(issuer)
            .createCertificate(recipient.address, "Bachelor", "");

        const certificates = await identityChain.connect(recipient).getMyCertificates();
        expect(certificates.length).to.equal(1);
        expect(certificates[0].title).to.equal("Bachelor");
    });

    it("Should accept a certificate", async () => {
        const identityChain = await ethers.deployContract("IdentityChain");
        const [issuer, recipient] = await ethers.getSigners();

        await identityChain
            .connect(issuer)
            .createCertificate(recipient.address, "Bachelor", "");

        await identityChain.connect(issuer).acceptCertificate(1);
        const certificate = await identityChain.getCertificateById(1);
        expect(certificate.accepted).to.equal("ACCEPTED");
    });

    it("Should deny a certificate", async () => {
        const identityChain = await ethers.deployContract("IdentityChain");
        const [issuer, recipient] = await ethers.getSigners();

        await identityChain
            .connect(issuer)
            .createCertificate(recipient.address, "Bachelor", "");

        await identityChain.connect(issuer).denyCertificate(1);
        const certificate = await identityChain.getCertificateById(1);
        expect(certificate.accepted).to.equal("DENIED");
    });

    it("Should create and retrieve a job", async () => {
        const identityChain = await ethers.deployContract("IdentityChain");
        const [creator] = await ethers.getSigners();

        await identityChain.connect(creator).createJob("Developer", "Smart contract development");
        const jobs = await identityChain.getAllJobs();

        expect(jobs.length).to.equal(1);
        expect(jobs[0].title).to.equal("Developer");
        expect(jobs[0].description).to.equal("Smart contract development");
    });

    it("Should apply to a job", async () => {
        const identityChain = await ethers.deployContract("IdentityChain");
        const [creator, applicant] = await ethers.getSigners();

        await identityChain.connect(creator).createJob("Tester", "Test smart contracts");
        await identityChain
            .connect(applicant)
            .applyToJob(1, []);

        const applications = await identityChain.getApplicationById(1);
        expect(applications.certificateIds.length).to.equal(0);
    });

    it("Should retrieve jobs for a user", async () => {
        const identityChain = await ethers.deployContract("IdentityChain");
        const [creator, applicant] = await ethers.getSigners();

        // Creator creates two jobs
        await identityChain.connect(creator).createJob("Job1", "Description1");
        await identityChain.connect(creator).createJob("Job2", "Description2");
        await identityChain.connect(creator).createJob("Job3", "Description3");
        await identityChain.connect(creator).createJob("Job4", "Description4");

        // Applicant applies to both jobs
        await identityChain.connect(applicant).applyToJob(1, []);
        await identityChain.connect(applicant).applyToJob(2, []);

        // Retrieve jobs for the applicant
        const myJobs = await identityChain.connect(applicant).getMyJobs(false);
        const companyJobs = await identityChain.connect(creator).getMyJobs(true);

        expect(myJobs.length).to.equal(2);
        expect(companyJobs.length).to.equal(4);
        expect(myJobs[0].title).to.equal("Job1");
        expect(myJobs[1].title).to.equal("Job2");

        expect(companyJobs[0].title).to.equal("Job1");
        expect(companyJobs[1].title).to.equal("Job2");
        expect(companyJobs[2].title).to.equal("Job3");
        expect(companyJobs[3].title).to.equal("Job4");
    });
});
