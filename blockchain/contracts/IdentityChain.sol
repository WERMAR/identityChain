// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract IdentityChain {
    struct Certificate {
        uint certificateId;
        string title;
        address issuedBy;
        string document;
        uint256 issuedAt;
        address[] sharedWith;
        string accepted;
    }

    struct Application {
        Certificate[] certificates;
    }

    mapping(address => Certificate[]) private users;
    mapping(string => Application[]) private jobs;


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

        Certificate memory newCertificate = Certificate({
            certificateId: users[receiver].length,
            title: title,
            issuedBy: msg.sender,
            accepted: "PENDING",
            document: document,
            sharedWith: new address[](0),
            issuedAt: block.timestamp
        });

        users[receiver].push(newCertificate);
    }

    function getMyCertificates() public view returns (Certificate[] memory) {
        return users[msg.sender];
    }

    function getCertificates(
        address receiver
    ) private view returns (Certificate[] memory) {
        return users[receiver];
    }

    function getCertificateById(uint certificateId) private view returns (Certificate storage) {
        Certificate[] storage userCertificates = users[msg.sender];
        for (uint i = 0; i < userCertificates.length; i++) {
            if (userCertificates[i].certificateId == certificateId) {
                return userCertificates[i];
            }
        }
        revert("Certificate not found");
    }

    function acceptCertificate(uint certificateId) public {
        Certificate storage certificate = getCertificateById(certificateId);
        certificate.accepted = "ACCEPTED";
    }

    function denyCertificate(uint certificateId) public {
        Certificate storage certificate = getCertificateById(certificateId);
        certificate.accepted = "DENIED";
    }

    function shareCertificate(uint certificateId, address receiver) public {
        Certificate storage certificate = getCertificateById(certificateId);
        for (uint i = 0; i < certificate.sharedWith.length; i++) {
            require(certificate.sharedWith[i] != receiver, "Address already shared with this certificate");
        }
        certificate.sharedWith.push(receiver);
    }

    function getSharedCertificates(address user) public view returns (Certificate[] memory) {
        Certificate[] storage userCerts = users[user];
        
        // Create a temporary array to hold the maximum possible size
        Certificate[] memory tempArray = new Certificate[](userCerts.length);
        uint count = 0;

        // Single loop to filter shared certificates
        for (uint i = 0; i < userCerts.length; i++) {
            for (uint j = 0; j < userCerts[i].sharedWith.length; j++) {
                if (userCerts[i].sharedWith[j] == msg.sender) {
                    tempArray[count] = userCerts[i]; // Store the certificate in the temp array
                    count++;
                    break; // No need to check further if found
                }
            }
        }

        // Create a memory array of the exact size
        Certificate[] memory ret = new Certificate[](count);
        for (uint i = 0; i < count; i++) {
            ret[i] = tempArray[i]; // Copy the valid certificates to the final array
        }

        return ret; // Return the memory array of shared certificates
    }
}
