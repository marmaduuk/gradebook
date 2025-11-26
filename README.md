# ConfidentialGrades

Grade system with encrypted results. Statistics computed without revealing individual grades.

## Description

ConfidentialGrades enables grade management where individual student grades remain encrypted while statistics are computed.

## Features

- Encrypted grade assignment
- Private result aggregation
- Confidential class statistics
- Encrypted norm comparison
- Private grade history
- Public decryption for student

## Installation

```bash
npm install
```

## Deployment

```bash
npm run deploy:sepolia
```

## Structure

```
ConfidentialGrades/
├── grading/
│   ├── GradingSystem.sol
│   ├── GradeAggregator.sol
│   └── StatisticsCalculator.sol
├── deploy/
├── test/
└── ui/
```

## Contracts

- **GradingSystem** - Main grading system
- **GradeAggregator** - Encrypted grade aggregation
- **StatisticsCalculator** - Private statistics

## Tech

- Zama FHEVM v0.9
- Hardhat
- React

MIT


