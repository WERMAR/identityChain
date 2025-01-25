// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract IdentityChain {
    struct Certificate {
        uint certificateId;
        string title;
        address issuedBy;
        string document;
        uint256 issuedAt;
        string accepted;
    }

    struct Application {
        uint[] certificateIds;
    }

    struct Job {
        uint jobId;
        string title;
        string description;
        address createdBy;
        uint[] applications;
    }

    mapping(uint => Certificate) private certificateStore;
    uint private certificateCount = 0;
    mapping(address => uint[]) private users;
    mapping(address => uint[]) private issued;
    mapping(uint => Job) private jobStore;
    uint private jobCount = 0;
    uint[] private _jobIds;
    mapping(address => uint[]) private businesses;
    mapping(address => uint[]) private personalAppliedJob;
    mapping(uint => Application) private applicationStore;
    uint private applicationCount = 0;

    function ping() external pure returns (string memory) {
        return "Pong";
    }

    function createCertificate(
        address receiver,
        string memory title,
        string memory document
    ) public {
        require(receiver != address(0), "Invalid receiver address");
        require(bytes(title).length > 0, "Title cannot be empty");

        certificateCount++;
        Certificate memory newCertificate = Certificate({
            certificateId: certificateCount,
            title: title,
            issuedBy: msg.sender,
            accepted: "PENDING",
            document: document,
            issuedAt: block.timestamp
        });
        certificateStore[certificateCount] = newCertificate;
        users[receiver].push(certificateCount);
        issued[msg.sender].push(certificateCount);
    }

    function getMyCertificates() public view returns (Certificate[] memory) {
        return getCertificatesByArray(users[msg.sender]);
    }

    function getIssuedCertificates() public view returns (Certificate[] memory) {
        return getCertificatesByArray(issued[msg.sender]);
    }

    function getCertificateById(uint certificateId) public view returns (Certificate memory) {
        return certificateStore[certificateId];
    }

    function getCertificatesByArray(uint[] memory certificateIds) private view returns (Certificate[] memory) {
        Certificate[] memory foundCertificates = new Certificate[](certificateIds.length);
        for (uint i = 0; i < certificateIds.length; i++) {
            foundCertificates[i] = certificateStore[certificateIds[i]];
        }
        return foundCertificates;
    }

    function acceptCertificate(uint certificateId) public {
        Certificate storage certificate = certificateStore[certificateId];
        certificate.accepted = "ACCEPTED";
    }

    function denyCertificate(uint certificateId) public {
        Certificate storage certificate = certificateStore[certificateId];
        certificate.accepted = "DENIED";
    }

    function createJob(string memory title, string memory description) public {
        jobCount++;
        Job memory newJob = Job({
            jobId: jobCount,
            title: title,
            description: description,
            createdBy: msg.sender,
            applications: new uint[](0)
        });
        jobStore[jobCount] = newJob;
        _jobIds.push(jobCount); // Store the job ID
        businesses[msg.sender].push(jobCount);
    }

    function getJobById(uint jobId) private view returns (Job storage) {
        return jobStore[jobId];
    }

    function getJobsByArray(uint[] memory jobIds) private view returns (Job[] memory) {
        Job[] memory foundJobs = new Job[](jobIds.length);
        for (uint i = 0; i < jobIds.length; i++) {
            foundJobs[i] = jobStore[jobIds[i]];
        }
        return foundJobs;
    }

    function getAllJobs() public view returns (Job[] memory) {
        Job[] memory allJobs = new Job[](jobCount);
        for (uint i = 0; i < jobCount; i++) {
            allJobs[i] = jobStore[_jobIds[i]];
        }
        return allJobs;
    }

    function getMyJobs(bool _forCompany) public view returns (Job[] memory) {
        if (_forCompany) {
            return getJobsByArray(businesses[msg.sender]);
        } else {
            return getJobsByArray(personalAppliedJob[msg.sender]);
        }
    }

    function getApplicationById(uint applicationId) public view returns (Application memory) {
        return applicationStore[applicationId];
    }

    // TODO: Fix issue with duplicate applications per Job from same User
    function applyToJob(uint jobId, uint[] memory certificateIds) public {
        applicationCount++;
        Job storage job = getJobById(jobId);
        Application memory newApplication = Application({
            certificateIds: certificateIds
        });
        applicationStore[applicationCount] = newApplication;
        job.applications.push(applicationCount);
        personalAppliedJob[msg.sender].push(jobId);
    }
}
