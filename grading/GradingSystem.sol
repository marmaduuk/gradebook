// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint32} from "@fhevm/solidity/lib/FHE.sol";

contract GradingSystem is ZamaEthereumConfig {
    using FHE for euint32;
    struct Grade {
        address student;
        uint256 assignmentId;
        euint32 score;
        uint256 timestamp;
    }

    mapping(address => Grade[]) public studentGrades;
    mapping(uint256 => euint32) public classAverage;
    uint256 public assignmentCounter;

    event GradeAssigned(address indexed student, uint256 indexed assignmentId);
    event StatisticsUpdated(uint256 indexed assignmentId);

    function assignGrade(
        address student,
        uint256 assignmentId,
        euint32 encryptedScore
    ) external {
        studentGrades[student].push(Grade({
            student: student,
            assignmentId: assignmentId,
            score: encryptedScore,
            timestamp: block.timestamp
        }));
        emit GradeAssigned(student, assignmentId);
    }

    function updateClassAverage(uint256 assignmentId, euint32 encryptedAverage) external {
        classAverage[assignmentId] = encryptedAverage;
        emit StatisticsUpdated(assignmentId);
    }
}


